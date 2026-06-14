import { createClient } from '@supabase/supabase-js'

// Public project credentials. The anon key is *designed* to be exposed in
// client-side bundles — access is gated by Row Level Security policies on the
// Storage bucket (anonymous visitors may INSERT/upload but not read or list).
// Set these in a local `.env` (see .env.example) and as build-time secrets in
// CI. Vite inlines any VITE_-prefixed var at build time.
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Storage bucket where client tax documents land. Create it as a PRIVATE
// bucket in the Supabase dashboard — these files contain PII (W-2s, SSNs).
export const DOCUMENTS_BUCKET = 'client-documents'

// `null` when the env vars aren't set, so the upload UI can show a clear
// "not configured yet" message instead of throwing.
export const supabase = url && anonKey ? createClient(url, anonKey) : null
export const isSupabaseConfigured = Boolean(supabase)
