import type { LibraryItem } from '../data/types'

export type SortOrder = 'original' | 'alphabetical' | 'favorites'

export interface Filters {
  query: string
  category: string
  favoritesOnly: boolean
  sort: SortOrder
}

export function filterItems<T extends LibraryItem>(
  items: T[],
  filters: Filters,
  textOf: (item: T) => string,
  isFavorite: (item: T) => boolean,
): T[] {
  const terms = filters.query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = items.filter((item) => {
    const haystack = `${item.name} ${textOf(item)}`.toLowerCase()
    return (
      terms.every((term) => haystack.includes(term)) &&
      (!filters.category || item.category === filters.category) &&
      (!filters.favoritesOnly || isFavorite(item))
    )
  })
  if (filters.sort === 'alphabetical') found.sort((a, b) => a.name.localeCompare(b.name))
  if (filters.sort === 'favorites') found.sort((a, b) => Number(isFavorite(b)) - Number(isFavorite(a)))
  return found
}

/** 'Bold & Alternative' becomes 'bold-alternative'. */
export const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export const formatEntry = (name: string, text: string) => `${name}\n\n${text}`

export const formatList = (
  title: string,
  items: { name: string; number?: number }[],
  texts: string[],
) =>
  [
    title.toUpperCase(),
    ...items.map((item, i) => `${item.number ? `${item.number}. ` : ''}${item.name}\n${texts[i]}`),
  ].join('\n\n')
