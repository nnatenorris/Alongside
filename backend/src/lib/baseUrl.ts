// The public HTTPS address of this API. Set PUBLIC_BASE_URL explicitly, or on
// Render it's filled in automatically from RENDER_EXTERNAL_URL.
export function publicBaseUrl(): string {
  const url =
    process.env.PUBLIC_BASE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    `http://localhost:${process.env.PORT || 4000}`;
  return url.replace(/\/+$/, "");
}
