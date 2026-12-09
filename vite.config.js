import { createHash } from 'node:crypto'
import { defineConfig } from 'vite'

// GitHub Pages can't send security headers, so the Content Security Policy goes
// in a <meta> tag instead. It is added at build time only (it would get in the
// way of the dev server), and the hash of the small inline theme script is
// calculated here so it never goes out of date.
function contentSecurityPolicy() {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
        const hashes = inlineScripts.map(
          ([, code]) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`
        )

        const policy = [
          "default-src 'self'",
          `script-src 'self' ${hashes.join(' ')}`.trim(),
          "style-src 'self'",
          "img-src 'self' data:",
          "font-src 'self'",
          "connect-src 'self'",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          'upgrade-insecure-requests',
        ].join('; ')

        return html.replace(
          '<head>',
          `<head>\n  <meta http-equiv="Content-Security-Policy" content="${policy}" />`
        )
      },
    },
  }
}

export default defineConfig({
  plugins: [contentSecurityPolicy()],
})
