const LS = String.fromCharCode(0x2028);
const PS = String.fromCharCode(0x2029);

/**
 * Renders structured data. JSON is escaped so that no value can close the <script> tag (XSS-safe).
 * application/ld+json is data, not executable script, so it is not affected by the CSP.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .split(LS)
    .join("\\u2028")
    .split(PS)
    .join("\\u2029");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
