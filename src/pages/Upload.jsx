import { useRef, useState } from 'react'
import { contact } from '../siteConfig'
import { supabase, DOCUMENTS_BUCKET, isSupabaseConfigured } from '../lib/supabase'
import Seo from '../components/Seo'
import './Upload.css'

// Files are uploaded to a private Supabase Storage bucket. After they land,
// we ping the office by email through Formspree (text only, which works on the
// free plan) so they know to review the new documents in the dashboard.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpqerbea'

const MAX_FILE_MB = 25
const MAX_FILES = 15
const ALLOWED_EXT = ['pdf', 'jpg', 'jpeg', 'png', 'heic', 'webp', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'txt']
const ACCEPT_ATTR = ALLOWED_EXT.map((e) => `.${e}`).join(',')

// Documents clients commonly need to send — shown as helpful guidance.
const SUGGESTED_DOCS = [
  'W-2 (wages)',
  '1099-NEC / 1099-MISC',
  '1099-INT / 1099-DIV',
  '1098 (mortgage interest)',
  'Prior-year tax return',
  'Receipts & deductions',
]

function fileExt(name) {
  const dot = name.lastIndexOf('.')
  return dot >= 0 ? name.slice(dot + 1).toLowerCase() : ''
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function iconForExt(ext) {
  if (['jpg', 'jpeg', 'png', 'heic', 'webp'].includes(ext)) return '🖼️'
  if (['xls', 'xlsx', 'csv'].includes(ext)) return '📊'
  if (ext === 'pdf') return '📕'
  return '📄'
}

export default function Upload() {
  const [files, setFiles] = useState([])
  const [info, setInfo] = useState({ name: '', email: '' })
  const [dragging, setDragging] = useState(false)
  const [rejected, setRejected] = useState([]) // [{name, reason}]
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [progress, setProgress] = useState(0)
  const [errorMsg, setErrorMsg] = useState('')
  const inputRef = useRef(null)

  function addFiles(fileList) {
    const incoming = Array.from(fileList)
    const accepted = []
    const newlyRejected = []

    // Validate purely against current state — no mutation inside a setState
    // updater (StrictMode double-invokes those, which would duplicate messages).
    for (const file of incoming) {
      const ext = fileExt(file.name)
      const dupe = [...files, ...accepted].some((f) => f.name === file.name && f.size === file.size)
      if (!ALLOWED_EXT.includes(ext)) {
        newlyRejected.push({ name: file.name, reason: 'unsupported file type' })
      } else if (file.size > MAX_FILE_MB * 1024 * 1024) {
        newlyRejected.push({ name: file.name, reason: `over ${MAX_FILE_MB} MB` })
      } else if (dupe) {
        newlyRejected.push({ name: file.name, reason: 'already added' })
      } else if (files.length + accepted.length >= MAX_FILES) {
        newlyRejected.push({ name: file.name, reason: `max ${MAX_FILES} files` })
      } else {
        accepted.push(file)
      }
    }

    if (accepted.length) {
      setFiles((current) => [...current, ...accepted])
      setStatus('idle')
    }
    setRejected(newlyRejected)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files)
  }

  function removeFile(idx) {
    setFiles((f) => f.filter((_, i) => i !== idx))
  }

  function handleInfoChange(e) {
    setInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!files.length) return
    if (!isSupabaseConfigured) {
      setErrorMsg('Document storage isn’t configured yet. Please email your documents instead.')
      setStatus('error')
      return
    }
    setStatus('loading')
    setErrorMsg('')
    setProgress(0)

    // Group every client's documents under their OWN folder, keyed by email
    // (unique + stable per client). Within it, a dated sub-folder per submission
    // keeps repeat visits separate and avoids filename collisions. Supabase
    // "folders" are just path prefixes, so this nested path creates the
    // structure automatically:  <email>/<date>_<name>/<file>
    const clientKey =
      info.email.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '-').replace(/^-+|-+$/g, '') || 'unknown-client'
    const nameSlug =
      info.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'client'
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') // 2026-06-22-14-30
    const folder = `${clientKey}/${stamp}_${nameSlug}`

    const uploaded = []
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
        const path = `${folder}/${i + 1}-${safeName}`
        const { error } = await supabase.storage
          .from(DOCUMENTS_BUCKET)
          .upload(path, file, { upsert: false, contentType: file.type || undefined })
        if (error) throw error
        uploaded.push(path)
        // Progress by file count — supabase-js doesn't expose byte progress.
        setProgress(Math.round(((i + 1) / files.length) * 100))
      }

      // Record the submission for easy tracking in the dashboard. Non-fatal:
      // the files are already stored, so a logging failure shouldn't error out.
      const { error: insertError } = await supabase.from('submissions').insert({
        name: info.name,
        email: info.email,
        storage_folder: folder,
        file_paths: uploaded,
      })
      if (insertError) console.warn('Could not record submission:', insertError)

      // Notify the office. A failed notification shouldn't fail the upload —
      // the files are already safely stored — so swallow any error here.
      await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Secure document upload — ${info.name}`,
          name: info.name,
          email: info.email,
          files_uploaded: uploaded.join('\n'),
          storage_location: `${DOCUMENTS_BUCKET}/${folder}`,
        }),
      }).catch(() => {})

      setStatus('success')
    } catch (err) {
      console.error('Document upload failed:', err)
      setErrorMsg('Upload failed. Please try again, or email your documents to us.')
      setStatus('error')
    }
  }

  function resetAll() {
    setFiles([])
    setInfo({ name: '', email: '' })
    setRejected([])
    setStatus('idle')
    setErrorMsg('')
    setProgress(0)
  }

  const totalBytes = files.reduce((sum, f) => sum + f.size, 0)
  const canSubmit = files.length > 0 && info.name.trim() && info.email.trim() && status !== 'loading'

  return (
    <div>
      <Seo
        title="Upload Documents"
        description="Securely upload your W-2s, 1099s, and other tax documents to Divine Tax Services. Drag and drop your files — encrypted in transit over HTTPS."
      />
      <div className="page-hero">
        <p className="page-hero-label">Secure Client Portal</p>
        <h1>Upload Your Documents</h1>
        <p>Drag and drop your W-2s, 1099s, and other tax paperwork. Your files are encrypted in transit.</p>
      </div>

      <section className="section">
        <div className="section-inner upload-inner">
          {status === 'success' ? (
            <div className="upload-success">
              <div className="upload-success-icon" aria-hidden="true">🔒</div>
              <h2>Documents Received!</h2>
              <p>
                Thanks, {info.name.split(' ')[0] || 'there'}. We've securely received your
                {files.length === 1 ? ' file' : ` ${files.length} files`} and will review them shortly.
                You'll hear from us within one business day. Questions? Call <a href={contact.phoneHref}>{contact.phone}</a>.
              </p>
              <button className="btn-primary" onClick={resetAll}>Upload More Documents</button>
            </div>
          ) : (
            <div className="upload-grid">
              {/* ─── Upload column ─── */}
              <form className="upload-main" onSubmit={handleSubmit}>
                <div
                  className={`upload-drop${dragging ? ' is-dragging' : ''}`}
                  onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => inputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click() } }}
                  aria-label="Drag and drop files here, or click to browse"
                >
                  <div className="upload-drop-icon" aria-hidden="true">📤</div>
                  <p className="upload-drop-title">
                    <strong>Drag &amp; drop</strong> files here, or <span className="upload-browse">browse</span>
                  </p>
                  <p className="upload-drop-hint">
                    PDF, images, Word, Excel · up to {MAX_FILE_MB} MB each · {MAX_FILES} files max
                  </p>
                  <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept={ACCEPT_ATTR}
                    onChange={(e) => { addFiles(e.target.files); e.target.value = '' }}
                    hidden
                  />
                </div>

                {rejected.length > 0 && (
                  <ul className="upload-rejected" aria-live="polite">
                    {rejected.map((r, i) => (
                      <li key={`${r.name}-${i}`}>
                        <span aria-hidden="true">⚠️</span> <strong>{r.name}</strong> skipped — {r.reason}
                      </li>
                    ))}
                  </ul>
                )}

                {files.length > 0 && (
                  <div className="upload-list">
                    <div className="upload-list-head">
                      <span>{files.length} {files.length === 1 ? 'file' : 'files'} · {formatBytes(totalBytes)}</span>
                      {status !== 'loading' && (
                        <button type="button" className="upload-clear" onClick={() => setFiles([])}>Clear all</button>
                      )}
                    </div>
                    <ul>
                      {files.map((file, i) => (
                        <li key={`${file.name}-${file.size}`} className="upload-item">
                          <span className="upload-item-icon" aria-hidden="true">{iconForExt(fileExt(file.name))}</span>
                          <div className="upload-item-meta">
                            <span className="upload-item-name">{file.name}</span>
                            <span className="upload-item-size">{formatBytes(file.size)}</span>
                          </div>
                          {status !== 'loading' && (
                            <button
                              type="button"
                              className="upload-item-remove"
                              onClick={() => removeFile(i)}
                              aria-label={`Remove ${file.name}`}
                            >
                              ✕
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Client identity */}
                <div className="upload-form-row">
                  <div className="upload-field">
                    <label className="upload-label" htmlFor="upload-name">Full Name *</label>
                    <input id="upload-name" className="upload-input" type="text" name="name"
                      value={info.name} onChange={handleInfoChange} placeholder="Jane Smith"
                      autoComplete="name" required />
                  </div>
                  <div className="upload-field">
                    <label className="upload-label" htmlFor="upload-email">Email Address *</label>
                    <input id="upload-email" className="upload-input" type="email" name="email"
                      value={info.email} onChange={handleInfoChange} placeholder="jane@example.com"
                      autoComplete="email" required />
                  </div>
                </div>

                {!isSupabaseConfigured && (
                  <p className="upload-notice">
                    ⚙️ Secure storage isn’t connected yet. Add your Supabase keys to <code>.env</code> to
                    enable uploads (see README).
                  </p>
                )}

                {status === 'loading' && (
                  <div className="upload-progress" aria-live="polite">
                    <div className="upload-progress-bar">
                      <div className="upload-progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="upload-progress-label">
                      Uploading {Math.min(Math.ceil(progress / 100 * files.length) || 1, files.length)} of {files.length}… {progress}%
                    </span>
                  </div>
                )}

                {status === 'error' && (
                  <p className="upload-error">
                    {errorMsg || 'Upload failed. Please try again, or email your documents to us.'}{' '}
                    <a href={contact.emailHref}>{contact.email}</a>
                  </p>
                )}

                <button type="submit" className="btn-primary upload-submit" disabled={!canSubmit}>
                  {status === 'loading' ? 'Uploading…' : `Securely Upload${files.length ? ` ${files.length} ` : ' '}${files.length === 1 ? 'File' : 'Files'} →`}
                </button>
              </form>

              {/* ─── Sidebar ─── */}
              <aside className="upload-side">
                <div className="upload-secure">
                  <div className="upload-secure-icon" aria-hidden="true">🔒</div>
                  <div>
                    <div className="upload-secure-title">Encrypted in transit</div>
                    <p>Files are sent over an encrypted HTTPS connection. We never ask for sensitive info by email.</p>
                  </div>
                </div>

                <div className="upload-checklist">
                  <p className="section-label">What to send</p>
                  <ul>
                    {SUGGESTED_DOCS.map((doc) => (
                      <li key={doc}><span aria-hidden="true">✓</span> {doc}</li>
                    ))}
                  </ul>
                  <p className="upload-checklist-note">
                    Not sure what you need? <a href={contact.phoneHref}>Call us</a> and we'll walk you through it.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
