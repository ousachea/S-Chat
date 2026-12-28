import { computed } from 'vue'
import type { CustomOutfit, LibraryItem } from '~/data/types'
import { bodyProfile } from '~/data/bodyProfile'
import { chatbotInstructions } from '~/data/chatbotInstructions'
import { expressions } from '~/data/expressions'
import { outfits } from '~/data/outfits'
import { poses } from '~/data/poses'

const STORAGE_KEY = 'character-reference:v1'

interface Saved {
  favorites: Record<string, boolean>
  edits: Record<string, string>
  custom: CustomOutfit[]
}

function read(): Saved {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    return {
      favorites: saved.favorites ?? {},
      edits: saved.edits ?? {},
      custom: Array.isArray(saved.custom) ? saved.custom : [],
    }
  } catch {
    return { favorites: {}, edits: {}, custom: [] }
  }
}

export function useLibrary() {
  const saved = useState<Saved>('library', read)
  const { show } = useToast()

  function update(change: (next: Saved) => void) {
    // Re-read first so a second open tab does not overwrite this one's changes.
    const next = read()
    change(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      saved.value = next
      return true
    } catch {
      show('Could not save. Browser storage is full or blocked.')
      return false
    }
  }

  const textOf = (item: { id: string; description: string }) => saved.value.edits[item.id] ?? item.description
  const isEdited = (id: string) => id in saved.value.edits
  const saveEdit = (id: string, text: string) => update((next) => { next.edits[id] = text })
  const resetEdit = (id: string) => update((next) => { delete next.edits[id] })

  const isFavorite = (item: LibraryItem) => saved.value.favorites[item.id] ?? item.isFavorite ?? false
  const toggleFavorite = (item: LibraryItem) => {
    const value = !isFavorite(item)
    update((next) => { next.favorites[item.id] = value })
  }

  const allOutfits = computed<LibraryItem[]>(() => [
    ...outfits,
    ...saved.value.custom.map((outfit, i) => ({ ...outfit, number: outfits.length + i + 1 })),
  ])
  const isCustom = (id: string) => saved.value.custom.some((outfit) => outfit.id === id)
  const addOutfit = (outfit: CustomOutfit) => update((next) => { next.custom.push(outfit) })
  const deleteOutfit = (id: string) =>
    update((next) => {
      next.custom = next.custom.filter((outfit) => outfit.id !== id)
      delete next.edits[id]
      delete next.favorites[id]
    })

  const section = (title: string, items: { id: string; name: string; number?: number; description: string }[]) =>
    formatList(title, items, items.map(textOf))

  const bodyText = computed(() => section('Permanent Body Reference', bodyProfile))
  const outfitsText = computed(() => section('Outfit Collection', allOutfits.value))
  const posesText = computed(() => section('Pose Library', poses))
  const expressionsText = computed(() => section('Facial Expressions', expressions))
  const instructionsText = computed(() => section('Chatbot Instructions', chatbotInstructions))
  const profileText = computed(() =>
    [bodyText, instructionsText, outfitsText, posesText, expressionsText].map((t) => t.value).join('\n\n\n'),
  )

  return {
    textOf, isEdited, saveEdit, resetEdit, isFavorite, toggleFavorite,
    allOutfits, isCustom, addOutfit, deleteOutfit,
    bodyText, outfitsText, posesText, expressionsText, instructionsText, profileText,
  }
}
