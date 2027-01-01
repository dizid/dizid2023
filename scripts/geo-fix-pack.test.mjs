// The AI Visibility Fix Pack page is a preview (T-1260): these tests keep it
// unlisted, noindex, without a payment path, and with a "suggested" price.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { buildIntakeMailto, geoFixPackPages, isWebsiteAddress } from '../src/data/geoFixPack.js'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const pages = Object.values(geoFixPackPages)

test('both languages have 6 deliverables, a suggested price and a not-final note', () => {
  for (const page of pages) assert.equal(page.deliverables.length, 6)
  assert.match(geoFixPackPages.en.price.label, /suggested/i)
  assert.match(geoFixPackPages.en.price.note, /not final/i)
  assert.match(geoFixPackPages.nl.price.label, /voorgestelde/i)
  assert.match(geoFixPackPages.nl.price.note, /nog niet vast/i)
})

test('the page is noindex, not in the sitemap and not linked from other files', () => {
  assert.match(read('src/views/GeoFixPackView.vue'), /name: 'robots', content: 'noindex/)
  const own = ['GeoFixPackView.vue', 'GeoIntakeForm.vue', 'geoFixPack.js', 'index.js']
  const sources = readdirSync(new URL('../src', import.meta.url), { recursive: true })
    .filter((file) => /\.(vue|js|html)$/.test(file) && !own.some((name) => file.endsWith(name)))
    .map((file) => `src/${file}`)
  for (const file of ['public/sitemap.xml', 'netlify.toml', 'index.html', ...sources]) {
    assert.doesNotMatch(read(file), /geo-fix-pack/, file)
  }
})

test('there is no payment path', () => {
  for (const file of ['src/views/GeoFixPackView.vue', 'src/components/GeoIntakeForm.vue', 'src/data/geoFixPack.js']) {
    assert.doesNotMatch(read(file), /stripe|checkout|paypal|ideal\b/i, file)
  }
})

test('website check accepts addresses with and without https', () => {
  for (const good of ['bakker.nl', ' https://www.bakker.nl/over-ons ', 'shop.bakker.co.uk']) assert.ok(isWebsiteAddress(good), good)
  for (const bad of ['', 'bakker', 'mijn bakker.nl', 'https://', '.nl']) assert.ok(!isWebsiteAddress(bad), bad)
})

test('the mailto link carries every answer, also with special characters', () => {
  const answers = { website: 'https://a.nl/?x=1&y=2', platform: 'Wix', city: "'s-Hertogenbosch", trade: 'Bed & breakfast' }
  const link = new URL(buildIntakeMailto(geoFixPackPages.nl.intake.email, answers))
  assert.equal(link.protocol + link.pathname, 'mailto:marc@dizid.com')
  for (const value of Object.values(answers)) assert.ok(link.searchParams.get('body').includes(value), value)
})
