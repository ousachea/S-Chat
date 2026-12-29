import assert from 'node:assert/strict'
import test from 'node:test'
import worker from '../worker/index.js'

const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3])

function service(key: string | undefined) {
  const stored = new Map<string, Uint8Array>()
  const PHOTOS = {
    list: async () => ({ objects: [...stored.keys()].map((name) => ({ key: name, etag: 'v1' })), truncated: false }),
    get: async (id: string) => (stored.has(id) ? { body: stored.get(id) } : null),
    put: async (id: string, bytes: Uint8Array) => { stored.set(id, bytes); return { etag: 'v1' } },
    delete: async (id: string) => { stored.delete(id) },
  }
  const env = { PHOTOS, UPLOAD_KEY: key, ALLOWED_ORIGINS: 'https://site.test' }
  const call = (method: string, path: string, sent?: string, body?: Uint8Array<ArrayBuffer>, origin = 'https://site.test') =>
    worker.fetch(new Request(`https://photos.test${path}`, { method, body, headers: { origin, ...(sent !== undefined && { authorization: `Bearer ${sent}` }) } }), env)
  return { stored, call }
}

test('only the right key can add or remove photos', async () => {
  const { stored, call } = service('secret')
  for (const wrong of [undefined, '', 'Secret', 'secret ' + 'x']) {
    assert.equal((await call('PUT', '/photos/outfit-04', wrong, jpeg)).status, 401)
    assert.equal((await call('DELETE', '/photos/outfit-04', wrong)).status, 401)
  }
  assert.equal(stored.size, 0)
  assert.equal((await call('PUT', '/photos/outfit-04', 'secret', jpeg)).status, 200)
  assert.deepEqual(await (await call('GET', '/photos')).json(), { 'outfit-04': 'v1' })
  assert.equal((await call('GET', '/photos/outfit-04')).status, 200)
  assert.equal((await call('DELETE', '/photos/outfit-04', 'secret')).status, 204)
  assert.equal((await call('GET', '/photos/outfit-04')).status, 404)

  const unset = service(undefined)
  assert.equal((await unset.call('PUT', '/photos/outfit-04', 'undefined', jpeg)).status, 401, 'no secret set means nobody can upload')
})

test('only JPEG photos of a sensible size, for real outfit ids, are stored', async () => {
  const { stored, call } = service('secret')
  assert.equal((await call('PUT', '/photos/outfit-04', 'secret', new TextEncoder().encode('<script>'))).status, 415)
  const large = new Uint8Array(5_000_001); large.set(jpeg)
  assert.equal((await call('PUT', '/photos/outfit-04', 'secret', large)).status, 413)
  for (const path of ['/photos/notes.txt', '/photos/../x', '/photos/outfit-', '/']) assert.equal((await call('PUT', path, 'secret', jpeg)).status, 404)
  assert.equal(stored.size, 0)
  assert.equal((await call('GET', '/photos', undefined, undefined, 'https://other.test')).headers.get('access-control-allow-origin'), null)
})
