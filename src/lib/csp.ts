/**
 * Strict Content-Security-Policy (spec v2 §9). A fresh nonce per request:
 * Next.js puts it on its own scripts and inline styles; our layouts put it
 * on the head script and palette style. 'strict-dynamic' lets nonce'd
 * scripts load the lazy chunks (e.g. the assistant panel). Style attributes
 * stay allowed (style-src-attr) because they can't run code.
 * See docs/DECISIONS.md D-016.
 */
/** `review`: the static prototype pages (removed before launch) can't carry a nonce. */
export function buildCsp(nonce: string, opts: { dev: boolean; review?: boolean; analyticsOrigin?: string }): string {
  const style = opts.review ? "'self' 'unsafe-inline'" : `'self' 'nonce-${nonce}'`;
  const script = opts.review ? "'self' 'unsafe-inline'" : `'self' 'nonce-${nonce}' 'strict-dynamic'`;
  return [
    "default-src 'self'",
    `script-src ${script}${opts.dev ? " 'unsafe-eval'" : ""}`,
    `style-src ${style}`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${opts.analyticsOrigin ? ` ${opts.analyticsOrigin}` : ""}`,
    "media-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    // The enquiry forms redirect to WhatsApp when JavaScript is off (wa.me forwards to api.whatsapp.com).
    "form-action 'self' https://wa.me https://api.whatsapp.com",
    "frame-ancestors 'none'",
    "manifest-src 'self'",
    ...(opts.dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export function newNonce(): string {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return btoa(String.fromCharCode(...b));
}
