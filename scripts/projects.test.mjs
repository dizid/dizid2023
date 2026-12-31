// Unit tests for the /api/projects mapping and the retired-site filter
// (netlify/functions/projects/projects.mts). Node 22.18+ strips the types.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isRetiredProject, mapRecord } from '../netlify/functions/projects/projects.mts'

test('retired sites are left out: Unplugged CV and The Daily Dog (live rows, Nov 27 2026)', () => {
  assert.equal(isRetiredProject({ url: 'https://unplugged.cv/' }), true)
  assert.equal(isRetiredProject({ url: 'https://dailydog.dizid.com' }), true)
  assert.equal(isRetiredProject({ url: 'https://www.unplugged.cv/cv' }), true)
  assert.equal(isRetiredProject({ url: 'HTTPS://DailyDog.Dizid.com/' }), true)
})

test('live sites, empty links and malformed links are kept', () => {
  assert.equal(isRetiredProject({ url: 'https://happyroam.dizid.com/' }), false)
  assert.equal(isRetiredProject({ url: 'https://dizid.com/' }), false)
  // A subdomain look-alike is not the retired host.
  assert.equal(isRetiredProject({ url: 'https://notunplugged.cv/' }), false)
  assert.equal(isRetiredProject({ url: null }), false)
  assert.equal(isRetiredProject({ url: 'not a url' }), false)
})

test('mapRecord reads URL, falling back to Link', () => {
  const fromLink = mapRecord({ id: 'rec1', fields: { Title: 'The Daily Dog', Link: 'https://dailydog.dizid.com' } })
  assert.equal(fromLink.url, 'https://dailydog.dizid.com')
  assert.equal(isRetiredProject(fromLink), true)
  const plain = mapRecord({ id: 'rec2', fields: { Name: 'Firehorse', URL: 'https://firehorse.info/', Technologies: 'Vue, Netlify' } })
  assert.equal(plain.title, 'Firehorse')
  assert.deepEqual(plain.tech, ['Vue', 'Netlify'])
  assert.equal(isRetiredProject(plain), false)
})
