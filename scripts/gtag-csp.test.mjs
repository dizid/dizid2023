// Guards the GA4 tag (board task T-0727) against a silent break: the site's CSP
// (netlify.toml) has no 'unsafe-inline', so the inline gtag snippet in index.html
// only runs because its exact sha256 hash is listed in script-src. Run: npm test
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const MEASUREMENT_ID = 'G-DWTGKT3FN7'
const indexHtml = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const netlifyToml = readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8')

// The value of the Content-Security-Policy header, split into { directive: [sources] }.
function cspDirectives() {
  const header = netlifyToml.match(/Content-Security-Policy\s*=\s*"([^"]+)"/)
  assert.ok(header, 'netlify.toml has a Content-Security-Policy header')
  return Object.fromEntries(
    header[1].split(';').map(part => part.trim().split(/\s+/)).map(([name, ...sources]) => [name, sources])
  )
}

// CSP hash of an inline script body, as the browser computes it (UTF-8, exact bytes).
function cspHash(scriptBody) {
  return `'sha256-${createHash('sha256').update(scriptBody, 'utf8').digest('base64')}'`
}

test('index.html loads gtag.js once and configures the GA4 measurement ID once', () => {
  const loaders = indexHtml.match(/<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=([^"]+)"><\/script>/g) || []
  assert.equal(loaders.length, 1)
  assert.ok(loaders[0].includes(`id=${MEASUREMENT_ID}"`))
  assert.equal(indexHtml.split(`gtag('config', '${MEASUREMENT_ID}')`).length - 1, 1)
})

test('every inline script in index.html is allowed by its sha256 hash in the CSP', () => {
  const inlineBodies = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1])
  assert.ok(inlineBodies.length >= 1, 'the inline gtag snippet is present')
  const scriptSrc = cspDirectives()['script-src']
  for (const body of inlineBodies) {
    assert.ok(scriptSrc.includes(cspHash(body)), `script-src lists ${cspHash(body)} (update netlify.toml after editing the inline snippet)`)
  }
})

test('the CSP allows the Google hosts gtag.js loads from and sends hits to', () => {
  const csp = cspDirectives()
  assert.ok(csp['script-src'].includes('https://www.googletagmanager.com'))
  // analytics.google.com is listed bare too: '*.' in CSP never matches the host itself, and gtag.js
  // sends GA4 hits there (seen blocked in Chromium before it was added, Dec 4 2026).
  for (const host of ['https://www.google-analytics.com', 'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://analytics.google.com', 'https://*.googletagmanager.com', 'https://www.google.com', 'https://stats.g.doubleclick.net']) {
    assert.ok(csp['connect-src'].includes(host), `connect-src lists ${host}`)
  }
  // The policy stays strict: no blanket inline scripts.
  assert.ok(!csp['script-src'].includes("'unsafe-inline'"))
})
