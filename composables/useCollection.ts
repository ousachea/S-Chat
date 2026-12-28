import { computed, ref, toValue, type MaybeRefOrGetter } from 'vue'
import type { LibraryItem } from '~/data/types'
import type { Filters } from '~/utils/collection'

const defaults: Filters = { query: '', category: '', favoritesOnly: false, sort: 'original' }

export function useCollection<T extends LibraryItem>(items: MaybeRefOrGetter<T[]>) {
  const { textOf, isFavorite } = useLibrary()
  const filters = ref<Filters>({ ...defaults })
  const results = computed(() => filterItems(toValue(items), filters.value, textOf, isFavorite))
  const reset = () => { filters.value = { ...defaults } }
  return { filters, results, reset }
}
