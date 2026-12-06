/**
 * Structured data for search engines and AI agents. `<` is escaped so a string
 * in the payload can never close the script element.
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
