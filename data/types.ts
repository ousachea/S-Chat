export interface LibraryItem {
  id: string
  number: number
  name: string
  description: string
  category?: string
  /** Image URL, or a path under /public such as "/images/office-secretary.jpg". Empty shows the placeholder. */
  image?: string
  /** Starting value only; clicking the heart in the app overrides it. */
  isFavorite?: boolean
}

/** An outfit added in the app and saved in this browser. */
export interface CustomOutfit {
  id: string
  name: string
  category: OutfitCategory
  description: string
  image: string
}

export type OutfitCategory =
  | 'Professional'
  | 'Uniform'
  | 'Luxury'
  | 'Evening'
  | 'Bold & Alternative'
  | 'Athletic'
  | 'Swim & Resort'
  | 'Slutty'
  | 'Whore Dresses'

export interface Outfit extends LibraryItem {
  category: OutfitCategory
  materials: string[]
  colors: { name: string; hex: string }[]
  garments: string[]
  neckline: string
  bottoms: string
  footwear: string
  accessories: string[]
  hairMakeup: string
  aesthetic: string
  image: string
  isFavorite: boolean
}

export type PoseCategory =
  | 'Standing Poses'
  | 'Sitting Poses'
  | 'Kneeling and Floor Poses'
  | 'Lying-Down Poses'
  | 'Chair Poses'
  | 'Table Poses'
  | 'Additional Seductive Poses'

/** Lowercase phrases, so they read well both in a list and inside the image prompt. */
export interface PoseDetails {
  body: string
  legs: string
  arms: string
  head: string
  expression: string
  setting: string
}

export interface Pose extends LibraryItem {
  category: PoseCategory
  image: string
  isFavorite: boolean
  /** Only poses in the Sexy & Seductive collection have these, and a page of their own. */
  details?: PoseDetails
}
