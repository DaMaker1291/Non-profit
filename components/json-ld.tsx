/**
 * JSON-LD without a client bundle.
 *
 * The closing sequence is escaped so authored text can never break out of the
 * script element. The payload is always built in the repository, never from a
 * request, but the escape costs nothing and keeps that true if a caller changes.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
