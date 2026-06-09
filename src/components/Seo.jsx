const SITE_NAME = 'Divine Tax Services'

/**
 * Per-page document head. React 19 hoists <title>/<meta> rendered anywhere
 * in the tree up into <head> — no react-helmet or extra deps needed.
 *
 * @param {string}  title       Page title (brand name is appended automatically).
 * @param {string}  description Meta description for search results.
 * @param {boolean} noIndex     When true, asks search engines not to index the page.
 */
export default function Seo({ title, description, noIndex = false }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noIndex && <meta name="robots" content="noindex" />}
    </>
  )
}
