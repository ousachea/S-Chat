import type { OutfitCategory, PoseCategory } from './types'

const head = (x: number, y: number) => `M${x - 1.7} ${y}a1.7 1.7 0 1 0 3.4 0a1.7 1.7 0 1 0-3.4 0`

/** Line drawings on a 20 by 20 grid. */
export const categoryIcons: Record<OutfitCategory | PoseCategory, string> = {
  // Briefcase
  Professional: 'M3 7h14v9.500H3zM7.500 7V4.500h5V7M3 11h14M10 10v2',
  // Peaked cap
  Uniform: 'M3 8.500 10 4l7 4.500-2 3.500H5zM5 12v1.500c3 1.200 7 1.200 10 0V12M4.500 14.500c3.500 2 7.500 2 11 0M10 7v2.500',
  // Ring with a stone
  Luxury: 'M5 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0M10 8 7 5l1.200-2.500h3.600L13 5zM7 5h6',
  // Cocktail glass
  Evening: 'M3.500 4h13L10 11zM10 11v6M6.500 17h7M6 6.700h8',
  // Boot
  'Bold & Alternative': 'M6 3h5.500v7l4.500 2.200c.7.400 1 1 1 1.800H6zM6 14v3h3v-1.500h8V14M9 5.500h2.500M9 8h2.500',
  // Dumbbell
  Athletic: 'M7 10h6M5 5.500h2v9H5zM13 5.500h2v9h-2zM3 8v4M17 8v4',
  // Sun over waves
  'Swim & Resort': 'M6 11a4 4 0 0 1 8 0M10 3v2M3.800 5.300l1.400 1.400M16.200 5.300l-1.400 1.400M2.500 14q1.900-1.600 3.750 0t3.750 0 3.750 0 3.750 0M2.500 17q1.900-1.600 3.750 0t3.750 0 3.750 0 3.750 0',
  // Lipstick
  Slutty: 'M7 11h6v6.500H7zM8 11V8h4v3M8.500 8V4.500L11.500 2.500V8',
  // Dress
  'Whore Dresses': 'M7 2.500v3l1 4L4.500 17h11L12 9.500l1-4v-3M7 5.500q3 2.500 6 0M8 9.500h4',

  'Standing Poses': `${head(10, 3.700)}M10 5.400v6.100M6.500 9 10 7l3.500 2M10 11.500 7.500 17.500M10 11.500l2.500 6`,
  'Sitting Poses': `${head(7.500, 4)}M7.500 5.700V12h5v5.500M7.500 8l4 1.500M4 12v5.500M4 14.500h5`,
  'Kneeling and Floor Poses': `${head(9, 4)}M9 5.700V12l4 4.500H5M9 8l3.500 2.500M3 17.500h14`,
  'Lying-Down Poses': `${head(4.200, 10.500)}M6.500 12.500H12l2.500-3 2.500 4M2.500 15.500h15`,
  // Chair
  'Chair Poses': 'M6 2.500V17.500M6 11h8v6.500M6 4h1.500v5H6',
  // Table
  'Table Poses': 'M2.500 7h15M4.500 7v10M15.500 7v10M4.500 10h11',
  // Camera
  'Additional Seductive Poses': 'M2.500 6.500h4L8 4.500h4l1.500 2h4v9.500h-15zM7 11a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
}
