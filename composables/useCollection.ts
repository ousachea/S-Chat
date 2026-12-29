import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue'
import type { LibraryItem } from '~/data/types'
import type { Filters } from '~/utils/collection'

const defaults: Filters = { query: '', category: '', favoritesOnly: false, sort: 'original' }

export function useCollection<T extends LibraryItem>(items: MaybeRefOrGetter<T[]>, key?: string) {
  const { textOf, isFavorite } = useLibrary()
  // With a key, search and sort are shared between pages and survive moving away and back.
  const filters = key ? useState<Filters>(`filters-${key}`, () => ({ ...defaults })) : ref<Filters>({ ...defaults })
  const results = computed(() => filterItems(toValue(items), filters.value, textOf, isFavorite))
  const reset = () => { filters.value = { ...defaults } }
  return { filters, results, reset }
}
