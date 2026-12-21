type Json = Record<string, unknown>;

/**
 * Renders one JSON-LD block. "<" is escaped so content can never close the script tag.
 * Pass a single node or a { "@context", "@graph" } object (see lib/schema.ts `graph`).
 */
export function JsonLd({ data, id }: { data: Json; id?: string }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
