// Stores outfit photos in R2. Anyone can view them; adding and removing needs the UPLOAD_KEY secret.
const MAX_BYTES = 5_000_000

const hash = async (text) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))).join()

/** Compares hashes, so the time taken says nothing about the key. A missing secret refuses everyone. */
const isOwner = async (request, env) =>
  Boolean(env.UPLOAD_KEY) && (await hash(request.headers.get('authorization') ?? '')) === (await hash(`Bearer ${env.UPLOAD_KEY}`))

async function listPhotos(bucket) {
  const photos = {}
  let cursor
  do {
    const page = await bucket.list({ cursor })
    for (const { key, etag } of page.objects) photos[key] = etag
    cursor = page.truncated ? page.cursor : undefined
  } while (cursor)
  return photos
}

async function handle(request, env) {
  const { method } = request
  const { pathname } = new URL(request.url)
  if (method === 'OPTIONS') return new Response(null, { status: 204 })
  if (method === 'GET' && pathname === '/photos') {
    return Response.json(await listPhotos(env.PHOTOS), { headers: { 'cache-control': 'no-store' } })
  }

  const id = pathname.match(/^\/photos\/((?:outfit|custom)-\d{1,16})$/)?.[1]
  if (!id) return new Response('Not found', { status: 404 })

  if (method === 'GET') {
    const photo = await env.PHOTOS.get(id)
    if (!photo) return new Response('Not found', { status: 404 })
    // Addresses carry a version, so a replaced photo is fetched again.
    return new Response(photo.body, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=86400' } })
  }

  if (method !== 'PUT' && method !== 'DELETE') return new Response('Method not allowed', { status: 405 })
  if (!(await isOwner(request, env))) return new Response('Wrong upload key', { status: 401 })

  if (method === 'DELETE') {
    await env.PHOTOS.delete(id)
    return new Response(null, { status: 204 })
  }
  if (Number(request.headers.get('content-length')) > MAX_BYTES) return new Response('Photo is too large', { status: 413 })
  const bytes = new Uint8Array(await request.arrayBuffer())
  if (bytes.length > MAX_BYTES) return new Response('Photo is too large', { status: 413 })
  // The site always sends JPEG, which starts with these bytes.
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) return new Response('Not a JPEG photo', { status: 415 })
  const { etag } = await env.PHOTOS.put(id, bytes)
  return Response.json({ version: etag })
}

export default {
  async fetch(request, env) {
    const response = await handle(request, env)
    const origin = request.headers.get('origin')
    response.headers.set('vary', 'Origin')
    response.headers.set('x-content-type-options', 'nosniff')
    if (origin && env.ALLOWED_ORIGINS.split(' ').includes(origin)) {
      response.headers.set('access-control-allow-origin', origin)
      response.headers.set('access-control-allow-methods', 'GET, PUT, DELETE')
      response.headers.set('access-control-allow-headers', 'authorization, content-type')
      response.headers.set('access-control-max-age', '86400')
    }
    return response
  },
}
