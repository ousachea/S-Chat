import type { LibraryItem, PoseDetails } from '../data/types'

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
  const plain = (text: string) => text.toLowerCase().replaceAll('’', "'")
  const terms = plain(filters.query).split(/\s+/).filter(Boolean)
  const found = items.filter((item) => {
    const haystack = plain(`${item.name} ${textOf(item)}`)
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

/** A complete prompt for an image tool. */
export const posePrompt = ({ name, details: d }: { name: string; details: PoseDetails }) =>
  `An adult fashion model in the "${name}" pose, ${d.body}. Legs: ${d.legs}. Arms: ${d.arms}. Head: ${d.head}. Expression: ${d.expression}. Setting: ${d.setting}. Fully clothed, tasteful fashion editorial styling, soft studio lighting, full-body photography, head-to-toe framing, entire subject visible, no cropping, feet fully visible, centered composition, portrait 2:3 aspect ratio.`
