import { computed } from 'vue'

const KEY_NAME = 'photo-upload-key'
const LONGEST_SIDE = 1600

function readKey() {
  try { return localStorage.getItem(KEY_NAME) ?? '' } catch { return '' }
}
function writeKey(key: string) {
  try { key ? localStorage.setItem(KEY_NAME, key) : localStorage.removeItem(KEY_NAME) } catch { /* Asked for again next time. */ }
}

/** Redraws the photo smaller. This also drops hidden details that phones store, such as the location. */
async function shrink(file: File): Promise<Blob> {
  const picture = await createImageBitmap(file)
  const scale = Math.min(1, LONGEST_SIDE / Math.max(picture.width, picture.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(picture.width * scale)
  canvas.height = Math.round(picture.height * scale)
  const context = canvas.getContext('2d')!
  context.fillStyle = '#fff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  context.drawImage(picture, 0, 0, canvas.width, canvas.height)
  picture.close()
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('empty photo'))), 'image/jpeg', 0.86))
}

/** Outfit photos kept in Cloudflare R2, behind the service in worker/. Off while no address is set. */
export function usePhotos() {
  const service = useRuntimeConfig().public.photosUrl.replace(/\/$/, '')
  const versions = useState<Record<string, string>>('photos', () => ({}))
  const key = useState('photo-key', readKey)
  const { show } = useToast()

  const photoOf = (id: string) => (versions.value[id] ? `${service}/photos/${id}?v=${versions.value[id]}` : '')

  async function loadPhotos() {
    if (!service) return
    try {
      versions.value = await $fetch<Record<string, string>>(`${service}/photos`)
    } catch (error) {
      console.warn('Photos unavailable, showing drawings', error)
    }
  }

  function setKey(value: string) {
    key.value = value.trim()
    writeKey(key.value)
  }

  async function send(method: 'PUT' | 'DELETE', id: string, body?: Blob) {
    let response: Response
    try {
      response = await fetch(`${service}/photos/${id}`, { method, body, headers: { authorization: `Bearer ${key.value}` } })
    } catch {
      show('Could not reach the photo storage. Check your connection and try again.')
      return
    }
    if (response.ok) return response
    if (response.status === 401) setKey('')
    show(response.status === 401 ? 'That upload key is not right. Enter it again.' : `The photo storage refused this (${response.status}). Try again later.`)
  }

  async function addPhoto(id: string, file: File) {
    let photo: Blob
    try {
      photo = await shrink(file)
    } catch {
      show('This file could not be read as a photo. Try a JPEG or PNG.')
      return false
    }
    const response = await send('PUT', id, photo)
    if (!response) return false
    const { version } = await response.json()
    versions.value = { ...versions.value, [id]: version }
    show('Photo saved')
    return true
  }

  async function removePhoto(id: string) {
    if (!(await send('DELETE', id))) return false
    const { [id]: _, ...rest } = versions.value
    versions.value = rest
    return true
  }

  return { enabled: Boolean(service), hasKey: computed(() => Boolean(key.value)), setKey, photoOf, loadPhotos, addPhoto, removePhoto }
}
