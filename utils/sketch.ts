import type { OutfitBack } from '../data/outfitBacks'

/** Building blocks for the outfit drawings. Garments are centered on x = 0; y runs from 20 (neck) to 290 (floor). */
export type Shoe = 'stiletto' | 'strappy' | 'platform' | 'maryJane' | 'sneaker' | 'boot' | 'wedge' | 'sandal'
export type Accessory = 'earrings' | 'necklace' | 'choker' | 'bracelet' | 'watch' | 'handbag' | 'clutch' | 'glasses' | 'sunglasses' | 'headpiece' | 'bow' | 'neckBow' | 'rings' | 'cap' | 'pillbox' | 'chefHat' | 'gloves'
export type Worn = Shoe | Accessory

export interface Shape {
  d: string
  fill?: string
  stroke?: string
  width?: number
  /** Name of a fabric pattern defined in OutfitSketch.vue, drawn over the fill. */
  texture?: 'lace' | 'plaid' | 'sequin' | 'leopard' | 'fishnet'
  opacity?: number
  /** Left off the back in the 3D view. */
  frontOnly?: boolean
  /** A thin line that also runs across the back in the 3D view. */
  allAround?: boolean
  /** What an accessory or shoe is, on its first shape, so the 3D view knows where it is worn. */
  kind?: Worn
  /** Outline of the whole wrapped cloth that this piece is cut from, which sets its curve in the 3D view. */
  cutFrom?: string
  /** Two front halves that are one piece of cloth behind. */
  joinBack?: boolean
}

type Point = [number, number] | [number, number, number, number]

/** Mirrors a right-hand outline, drawn from top center to bottom center, into a closed symmetrical path. */
function mirror(...points: Point[]): string {
  const end = (p: Point) => p.slice(-2) as [number, number]
  const [first, ...rest] = points
  let d = `M${end(first!).join(' ')}`
  for (const p of rest) d += p.length === 4 ? `Q${p.join(' ')}` : `L${p.join(' ')}`
  for (let i = points.length - 1; i > 0; i--) {
    const p = points[i]!
    const [x, y] = end(points[i - 1]!)
    d += p.length === 4 ? `Q${-p[0]} ${p[1]} ${-x} ${y}` : `L${-x} ${y}`
  }
  return `${d}Z`
}

/** Repeats a right-hand detail on the left. */
const both = (draw: (side: 1 | -1) => string) => draw(1) + draw(-1)
const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

export function detail(color: string) {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(color.slice(i, i + 2), 16)) as [number, number, number]
  return r * 0.3 + g * 0.6 + b * 0.1 > 110 ? '#5b474b' : '#b5a5a6'
}
const line = (color: string, d: string, width = 0.8): Shape => ({ d, stroke: detail(color), width })
const trim = (color: string, d: string, width = 2, allAround = false): Shape => ({ d, stroke: color, width, ...(allAround && { allAround }) })

export const buttons = (color: string, from: number, to: number, x = 0): Shape => {
  let d = ''
  for (let y = from; y <= to; y += 11) d += circle(x, y, 1.8)
  return { d, fill: color }
}

export const bodice = (c: string, texture?: Shape['texture']): Shape[] => [
  { d: mirror([0, 60], [7, 45, 21, 45], [32, 46, 34, 60], [35, 88, 24, 113], [0, 113]), fill: c, texture },
  line(c, both((s) => `M${s * 20} 46Q${s * 21} 84 ${s * 12} 113`)),
]
export const straps = (c: string) => trim(c, both((s) => `M${s * 25} 47L${s * 19} 24`), 2.5)
export const sidePanels = (c: string, texture?: Shape['texture']): Shape => ({
  d: both((s) => `M${s * 34} 62Q${s * 34} 88 ${s * 24} 113L${s * 16} 113Q${s * 25} 86 ${s * 26} 58Z`), fill: c, texture,
})
/** Closed uniform bodice with short sleeves. */
export const uniform = (c: string): Shape[] => [
  { d: both((s) => `M${s * 24} 33Q${s * 46} 36 ${s * 52} 66L${s * 37} 72L${s * 30} 52Z`), fill: c },
  { d: mirror([0, 42], [13, 29], [32, 37], [30, 54, 34, 68], [34, 92, 24, 113], [0, 113]), fill: c },
  line(c, both((s) => `M${s * 34} 68Q${s * 18} 76 ${s * 14} 113`)),
]
export const sweetheartSleeves = (c: string, puff = false): Shape => ({
  d: both((s) => puff
    ? `M${s * 24} 46Q${s * 28} 28 ${s * 46} 32Q${s * 64} 40 ${s * 54} 64Q${s * 44} 70 ${s * 35} 66Z`
    : `M${s * 22} 46L${s * 20} 30Q${s * 44} 30 ${s * 50} 60L${s * 35} 66Z`),
  fill: c,
})
export const collar = (c: string): Shape => ({ d: both((s) => `M${s * 13} 27L${s * 23} 41L${s * 8} 54L0 44Z`), fill: c, frontOnly: true })

const sleeves = (c: string, end = 128, wide = 0): Shape => ({
  d: both((s) => `M${s * 28} 35Q${s * (46 + wide)} 38 ${s * (50 + wide)} 66L${s * (58 + wide)} ${end}L${s * 45} ${end + 3}L${s * 32} 74Z`), fill: c,
})
export const blouse = (c: string, neck = 74): Shape[] => [
  sleeves(c),
  { d: mirror([0, neck], [14, 29], [32, 36], [31, 54, 34, 70], [34, 94, 25, 118], [0, 118]), fill: c },
  line(c, `M0 ${neck}V118${both((s) => `M${s * 33} 72Q${s * 20} 84 ${s * 15} 118M${s * 45.5} 122L${s * 57} 119`)}`),
  { d: both((s) => `M${s * 13} 26L${s * 25} 42L${s * 13} 56L${s * 1} ${neck}Z`), fill: c, frontOnly: true },
]
export const looseShirt = (c: string): Shape[] => [
  sleeves(c, 104, 7),
  { d: mirror([0, 84], [14, 29], [38, 37], [36, 56, 40, 74], [44, 110, 42, 142], [22, 154, 0, 146]), fill: c },
  line(c, `M0 84V146${both((s) => `M${s * 45} 98L${s * 64} 95M${s * 30} 82Q${s * 32} 116 ${s * 27} 148`)}`),
  { d: both((s) => `M${s * 13} 26L${s * 27} 42L${s * 14} 58L${s * 1} 84Z`), fill: c, frontOnly: true },
]
/** Lace layer that shows inside an open neckline. */
export const camisole = (c: string): Shape => ({ d: mirror([0, 64], [8, 54, 17, 56], [18, 100], [0, 100]), fill: c, texture: 'lace', frontOnly: true })
export const blazer = (c: string, hem = 142): Shape[] => [
  sleeves(c, 136, 3),
  { d: mirror([0, 94], [14, 27], [38, 34], [34, 54, 36, 72], [34, 96, 27, 114], [38, 126, 39, hem], ...(hem > 160 ? [[0, hem]] : [[6, hem + 3], [0, 116]]) as Point[]), fill: c },
  line(c, `M0 94V${hem > 160 ? hem : 116}${both((s) => `M${s * 14} 27L${s * 27} 50L${s * 20} 55L${s * 25} 60L0 94M${s * 15} 124L${s * 29} 122`)}`, 1),
]
export const waistcoat = (c: string): Shape[] => [
  { d: mirror([0, 84], [17, 34], [28, 37], [25, 58, 34, 72], [34, 94, 26, 114], [28, 122], [12, 131], [0, 119]), fill: c },
  line(c, `M0 84V119${both((s) => `M${s * 31} 74Q${s * 20} 88 ${s * 17} 126M${s * 17} 106L${s * 25} 104`)}`),
]
export const cardigan = (c: string): Shape[] => [
  sleeves(c, 130, 3),
  { d: both((s) => `M${s * 15} 28L${s * 36} 36Q${s * 34} 54 ${s * 37} 70Q${s * 38} 100 ${s * 34} 132L${s * 15} 134Q${s * 24} 80 ${s * 15} 28Z`), fill: c, joinBack: true },
  line(c, both((s) => `M${s * 34} 127L${s * 16} 129M${s * 46} 125L${s * 60} 122`)),
]
/** Open jacket worn over a uniform dress. */
export const openJacket = (c: string, edge: string): Shape[] => [
  sleeves(c, 130, 3),
  { d: both((s) => `M${s * 14} 28L${s * 37} 35Q${s * 34} 54 ${s * 37} 70Q${s * 35} 92 ${s * 29} 108L${s * 18} 112Q${s * 25} 74 ${s * 14} 28Z`), fill: c, joinBack: true },
  trim(edge, both((s) => `M${s * 14} 28Q${s * 25} 74 ${s * 18} 112M${s * 47} 126L${s * 60} 123`), 1.6),
]
export const cropTop = (c: string): Shape[] => [
  { d: mirror([0, 54], [10, 50, 12, 28], [24, 28], [23, 48, 34, 60], [36, 76, 31, 90], [0, 90]), fill: c },
  line(c, `M-31 84H31${both((s) => `M${s * 24} 52Q${s * 14} 66 0 70`)}`),
]
export const sportsJacket = (c: string): Shape[] => [
  sleeves(c, 128, 4),
  { d: both((s) => `M${s * 10} 22L${s * 16} 25L${s * 38} 35Q${s * 35} 54 ${s * 38} 72L${s * 36} 98H${s * 22}Q${s * 28} 60 ${s * 10} 22Z`), fill: c, joinBack: true },
  line(c, both((s) => `M${s * 10} 22Q${s * 28} 60 ${s * 22} 98M${s * 36} 93H${s * 23}M${s * 35} 38Q${s * 52} 62 ${s * 55} 126`), 1.1),
]

export const pencil = (c: string, hem = 180, texture?: Shape['texture']): Shape[] => [
  { d: mirror([0, 111], [24, 111], [41, 130, 39, 152], [35, hem], [0, hem]), fill: c, texture },
  line(c, `M-24.5 116H24.5${both((s) => `M${s * 13} 116L${s * 16} 136`)}`),
]
export const flared = (c: string, hem = 184, texture?: Shape['texture']): Shape[] => [
  { d: mirror([0, 111], [24, 111], [36, 134, 60, hem - 8], [32, hem + 3, 0, hem + 3]), fill: c, texture },
  line(c, both((s) => `M${s * 8} 116Q${s * 12} 150 ${s * 19} ${hem}M${s * 18} 116Q${s * 26} 146 ${s * 41} ${hem - 4}`)),
]
export const asymmetric = (c: string, flare = 0, texture?: Shape['texture']): Shape[] => [
  { d: `M-24 111H24Q41 130 ${39 + flare} 152L${38 + flare} 200Q0 184 ${-36 - flare} 168L${-39 - flare} 150Q-41 130 -24 111Z`, fill: c, texture },
  line(c, `M-18 114Q4 140 ${28 + flare} 193M-22 122Q-14 148 6 182`),
]
export const ruffles = (c: string, edge: string): Shape[] => [
  ...[186, 168, 150].flatMap((y, i) => {
    const w = 62 - i * 8
    let hem = `M${-w} ${y - 4}`
    for (let k = 0; k < 8; k++) hem += `q${w / 8} 9 ${w / 4} 0`
    return [{ d: `M-24 111H24Q${w - 14} 130 ${w} ${y - 4}H${-w}Q${14 - w} 130 -24 111Z`, fill: c }, { d: hem, fill: c, stroke: edge, width: 1.8 }]
  }),
]
export const gown = (c: string, inside = '#4f0813'): Shape[] => [
  { d: 'M-24 111H24Q42 134 39 164Q37 226 48 284Q70 288 78 292Q20 296 -40 290Q-34 220 -39 164Q-42 134 -24 111Z', fill: c },
  { d: 'M18 172Q22 236 12 292L34 292Q32 230 18 172Z', fill: inside, frontOnly: true },
  line(c, 'M-14 116Q-24 190 -20 288M4 116Q10 150 18 172M-28 150Q-32 220 -31 288M40 236Q42 262 48 288'),
]
/** Dress skirt with an opening on one side. */
export const slitSkirt = (c: string): Shape[] => [
  { d: 'M-24 111H24Q41 130 39 158L37 222H22L16 166L12 222H-35L-39 158Q-41 130 -24 111Z', fill: c, joinBack: true },
  line(c, 'M16 166Q12 140 2 114M-16 116Q-24 160 -22 220'),
]
export const leggings = (c: string): Shape[] => [
  { d: mirror([0, 111], [24, 111], [38, 130, 35, 160], [30, 220, 21, 284], [10, 284], [10, 210, 2, 158], [0, 152]), fill: c },
  line(c, `M-25 122H25M0 122V152${both((s) => `M${s * 33} 136Q${s * 18} 180 ${s * 19} 282`)}`),
]

export const belt = (c: string, buckle: string, height = 6): Shape[] => [
  { d: `M-26 ${114 - height / 2}H26V${114 + height / 2}H-26Z`, fill: c },
  { d: `M-5 ${113 - height / 2}H5V${115 + height / 2}H-5Z`, stroke: buckle, width: 1.8 },
]
export const apron = (c: string): Shape[] => [
  { d: mirror([0, 111], [18, 111], [34, 142, 28, 164], [14, 174, 0, 174]), fill: c, texture: 'lace', frontOnly: true },
  { d: 'M-25 108H25V115H-25Z', fill: c },
]
export const sweetheartTrim = (c: string, width = 2): Shape => ({ ...trim(c, 'M-34 60Q-32 46 -21 45Q-7 45 0 60Q7 45 21 45Q32 46 34 60', width), frontOnly: true })
export const hemTrim = (c: string, hem = 180) => trim(c, `M-35 ${hem - 1.5}H35`, 2, true)
export const piping = (c: string, end = 178) => trim(c, both((s) => `M${s * 34} 68Q${s * 18} 76 ${s * 14} 113L${s * 17} ${end}`), 1.5)
export const scarf = (c: string): Shape[] => [
  { d: 'M-14 28Q0 40 14 28L15 35Q0 48 -15 35Z', fill: c, frontOnly: true },
  { d: 'M4 38L20 58L9 64L0 42Z', fill: c, stroke: detail(c), width: 0.5, frontOnly: true },
]
export const nameplate = (c: string): Shape => ({ d: 'M12 62H26V67H12Z', fill: c })
export const wrap = (c: string): Shape[] => [
  { d: both((s) => `M${s * 30} 52Q${s * 62} 66 ${s * 56} 118Q${s * 60} 170 ${s * 50} 206L${s * 42} 204Q${s * 50} 150 ${s * 45} 110Q${s * 46} 80 ${s * 31} 66Z`), fill: c },
  line(c, both((s) => `M${s * 36} 60Q${s * 56} 78 ${s * 50} 120Q${s * 54} 168 ${s * 46} 204`)),
]

export const stockings = (c: string, band?: 'band' | 'lace' | 'fishnet', opacity = 0.62): Shape[] => {
  const d = both((s) => `M${s * 8} 198H${s * 29.8}Q${s * 29.5} 232 ${s * 22.8} 256L${s * 20} 280Q${s * 20.5} 292 ${s * 16.5} 292Q${s * 12} 292 ${s * 12} 280Q${s * 11} 240 ${s * 8} 198Z`)
  if (band === 'fishnet') return [{ d, stroke: c, texture: 'fishnet' }]
  return [
    { d, fill: c, opacity, texture: band === 'lace' ? 'lace' : undefined },
    ...(band === 'band' ? [{ d: both((s) => `M${s * 8} 198H${s * 29.8}L${s * 29.6} 209H${s * 9}Z`), fill: c, texture: 'lace' as const }] : []),
  ]
}
export const socks = (c: string): Shape[] => [
  { d: both((s) => `M${s * 9} 224H${s * 28}Q${s * 28} 246 ${s * 23} 262L${s * 21} 280Q${s * 21} 292 ${s * 16.5} 292Q${s * 12} 292 ${s * 12} 280Z`), fill: c },
  line(c, both((s) => `M${s * 9.5} 230H${s * 28}M${s * 9.8} 234H${s * 28}`)),
]

const as = (kind: Worn, [first, ...rest]: Shape[]): Shape[] => [{ ...first!, kind }, ...rest]

/** Shoes and accessories are drawn from their own top-left corner and placed by the sketch. */
export const stiletto = (c: string): Shape[] => as('stiletto', [
  { d: 'M1 3Q6 15 17 19Q29 25 45 30Q49 34 44 35L27 35Q15 33 9 22L7 36H5Q5 18 0 9Z', fill: c },
])
export const strappy = (c: string): Shape[] => as('strappy', [
  { d: 'M2 16Q14 20 24 30L46 33V35H26Q14 32 8 22L6 36H4Z', fill: c },
  trim(c, 'M3 17Q-1 6 8 5Q17 5 14 20M28 31Q32 20 42 32M10 5L22 28', 1.8),
])
export const platform = (c: string): Shape[] => as('platform', [
  { d: 'M1 1Q6 12 17 15Q30 20 45 25Q48 29 47 36H26Q17 29 11 22L10 36H4Q5 14 0 7Z', fill: c },
  line(c, 'M23 28Q34 30 47 30'),
])
export const maryJane = (c: string): Shape[] => as('maryJane', [
  { d: 'M1 8Q6 18 17 20Q28 20 32 24Q46 25 47 34L27 35Q17 34 11 27L10 36H4Q5 20 0 13Z', fill: c },
  trim(c, 'M12 20Q17 8 28 22', 2.5),
])
export const sneaker = (c: string, sole: string): Shape[] => as('sneaker', [
  { d: 'M2 12Q8 17 15 10Q24 22 38 24Q48 26 47 32H1Q-1 20 2 12Z', fill: c },
  { d: 'M0 31H48Q48 37 44 37H4Q0 37 0 31Z', fill: sole },
  trim(sole, 'M18 19L23 14M22 22L27 17M26 24L31 20', 1.3),
])
export const boot = (c: string, chunky = false, top = -50): Shape[] => as('boot', [
  { d: `M0 ${top}H22Q20 0 19 12Q34 22 46 26Q48 30 46 ${chunky ? 31 : 35}H26Q16 32 10 25L9 36H${chunky ? 0 : 5}Q4 0 0 ${top}Z`, fill: c },
  ...(chunky ? [{ d: 'M0 30H12V37H0ZM18 30H47V37H18Z', fill: c, stroke: detail(c), width: 0.6 }, line(c, 'M12 8L18 4M11 -2L18 -6M10 -12L19 -16M9 -22L20 -26', 1)] : [line(c, `M0 ${top + 5}H22`)]),
])
export const earrings = (c: string): Shape[] => as('earrings', [trim(c, 'M12 4V9M32 4V9', 1.3), { d: circle(12, 14, 4.5) + circle(32, 14, 4.5), fill: c }])
export const necklace = (c: string): Shape[] => as('necklace', [trim(c, 'M4 2Q8 28 22 30Q36 28 40 2', 1.3), { d: circle(22, 33, 3), fill: c }])
export const choker = (c: string): Shape[] => as('choker', [trim(c, 'M4 8Q22 22 40 8', 4), { d: circle(22, 20, 2.5), fill: '#bfc1c5' }])
export const bracelet = (c: string): Shape[] => as('bracelet', [{ d: 'M6 12a16 9 0 1 0 32 0a16 9 0 1 0 -32 0Z', stroke: c, width: 3 }])
export const watch = (strap: string, face: string): Shape[] => as('watch', [{ d: 'M17 0H27V36H17Z', fill: strap }, { d: circle(22, 18, 8), fill: face, stroke: strap, width: 1.5 }])
export const handbag = (c: string, metal: string): Shape[] => as('handbag', [
  trim(c, 'M12 16Q12 0 22 0Q32 0 32 16', 2.5),
  { d: 'M4 14H40L44 42H0Z', fill: c },
  line(c, 'M3 24H41'),
  { d: 'M19 21H25V28H19Z', fill: metal },
])
export const clutch = (c: string, metal: string): Shape[] => as('clutch', [{ d: 'M0 4H44V28H0Z', fill: c }, line(c, 'M0 4L22 18L44 4'), { d: circle(22, 18, 2.5), fill: metal }])
export const glasses = (c: string): Shape[] => as('glasses', [trim(c, `${circle(12, 10, 8)}${circle(33, 10, 8)}M20 9Q22.5 6 25 9`, 2)])
export const headpiece = (c: string): Shape[] => as('headpiece', [
  { d: 'M2 16Q22 -4 42 16L39 21Q22 6 5 21Z', fill: c, texture: 'lace' },
])
export const bow = (c: string): Shape[] => as('bow', [{ d: 'M22 12L6 3V21ZM22 12L38 3V21Z', fill: c }, { d: circle(22, 12, 3.5), fill: c, stroke: detail(c), width: 0.6 }])
export const neckBow = (c: string): Shape[] => as('neckBow', bow(c))
export const rings = (c: string): Shape[] => as('rings', [trim(c, circle(13, 10, 6) + circle(31, 10, 6), 2.2)])

/** Deep V top with halter straps; the opening is part of the outline. */
export const plunge = (c: string): Shape[] => [
  { d: mirror([0, 104], [12, 30], [18, 28], [24, 48, 34, 62], [35, 90, 24, 113], [0, 113]), fill: c },
  line(c, both((s) => `M${s * 31} 66Q${s * 24} 88 ${s * 13} 112`)),
]
export const halterTop = (c: string): Shape[] => [
  { d: mirror([0, 60], [9, 54, 14, 26], [19, 26], [22, 46, 34, 62], [35, 78, 30, 88], [0, 88]), fill: c },
  line(c, 'M-32 81H32'),
]
export const cowl = (c: string): Shape => line(c, 'M-20 52Q0 88 20 52M-26 60Q0 104 26 60M-30 72Q0 116 30 72', 1)
export const cutouts = (background: string): Shape => ({ d: both((s) => `M${s * 34} 84Q${s * 12} 92 ${s * 26} 108Z`), fill: background })
export const lacing = (c: string): Shape => trim(c, 'M-6 70L6 78M6 70L-6 78M-6 82L6 90M6 82L-6 90M-6 94L6 102M6 94L-6 102', 1.2)
export const ruching = (c: string): Shape => line(c, both((s) => [122, 132, 142, 152, 160].map((y) => `M${s * 37} ${y}Q${s * 22} ${y + 7} ${s * 8} ${y + 2}`).join('')))
export const bikiniTop = (c: string): Shape[] => [
  trim(c, both((s) => `M${s * 20} 56L${s * 17} 26`), 4),
  { d: both((s) => `M${s * 2} 78Q${s * 6} 58 ${s * 20} 52Q${s * 34} 60 ${s * 35} 80Q${s * 18} 92 ${s * 2} 78Z`), fill: c, frontOnly: true },
]
export const sarong = (c: string): Shape[] => [
  { d: mirror([0, 122], [29, 118], [42, 132, 40, 150], [0, 160]), fill: c },
  { d: 'M-31 124Q0 134 32 120Q48 190 40 262Q28 200 20 136Q6 210 -36 246Q-46 170 -31 124Z', fill: c, opacity: 0.55, cutFrom: 'M-31 119H32Q46 170 42 215L41 263H-41L-42 215Q-46 170 -31 119Z' },
  { d: 'M24 128L42 118L40 132ZM26 130L44 146L34 150Z', fill: c },
]
export const swimsuit = (c: string, ring: string): Shape[] => [
  { d: mirror([0, 100], [13, 28], [19, 28], [24, 48, 34, 62], [35, 90, 25, 114], [34, 124, 38, 134], [14, 146, 7, 172], [0, 172]), fill: c },
  { d: circle(0, 99, 5), stroke: ring, width: 2.2 },
]
export const meshRobe = (c: string): Shape[] => [
  { d: both((s) => `M${s * 18} 28L${s * 36} 34Q${s * 58} 44 ${s * 64} 130L${s * 48} 134L${s * 42} 90L${s * 46} 218H${s * 28}Q${s * 38} 100 ${s * 18} 28Z`), fill: c, texture: 'lace', opacity: 0.8, joinBack: true },
]
export const tieTop = (c: string): Shape[] => [
  { d: both((s) => `M${s * 28} 46Q${s * 50} 44 ${s * 50} 68L${s * 36} 74Z`), fill: c },
  { d: mirror([0, 64], [16, 50, 32, 46], [36, 66, 31, 88], [6, 84], [0, 78]), fill: c },
  { d: 'M0 78L-14 100L-5 102ZM0 78L14 100L5 102Z', fill: c, frontOnly: true },
]
export const shorts = (c: string): Shape[] => [
  { d: mirror([0, 111], [24, 111], [41, 130, 41, 158], [7, 164], [0, 150]), fill: c },
  line(c, `M-25 118H25M0 118V150${both((s) => `M${s * 13} 118Q${s * 16} 134 ${s * 34} 134M${s * 40} 154L${s * 7} 160`)}`),
]
export const robe = (c: string): Shape[] => [
  { d: both((s) => `M${s * 22} 30L${s * 37} 36Q${s * 60} 46 ${s * 66} 120L${s * 46} 124L${s * 41} 88L${s * 46} 172H${s * 30}Q${s * 40} 96 ${s * 22} 30Z`), fill: c, joinBack: true },
  line(c, both((s) => `M${s * 28} 38Q${s * 44} 96 ${s * 35} 172M${s * 65} 114L${s * 45} 118`)),
]
export const sunglasses = (c: string): Shape[] => as('sunglasses', [{ d: `${circle(12, 10, 9)}${circle(33, 10, 9)}`, fill: c }, trim(c, 'M20 8Q22.5 5 25 8', 2)])
export const wedge = (c: string, sole: string): Shape[] => as('wedge', [
  { d: 'M2 14Q14 18 26 28L47 31V36H4Z', fill: sole },
  trim(c, 'M5 15Q0 4 9 4Q19 5 15 19M28 29Q34 17 43 30', 3),
])
export const sandal = (c: string): Shape[] => as('sandal', [{ d: 'M0 31H48V35H0Z', fill: c }, trim(c, 'M4 31Q2 12 12 14Q18 18 16 31M26 31Q34 14 44 31', 2)])

export const fishnetDress = (c: string): Shape => ({
  d: mirror([0, 46], [16, 30], [34, 36], [50, 46, 60, 126], [48, 130], [42, 88, 34, 72], [34, 94, 25, 112], [42, 130, 38, 184], [0, 184]), stroke: c, texture: 'fishnet',
})
/** Straight-edged strapless bodice. */
export const tube = (c: string): Shape[] => [
  { d: mirror([0, 52], [32, 50], [38, 82, 24, 113], [0, 113]), fill: c },
  line(c, 'M-33 57Q0 61 33 57'),
]
export const oneShoulder = (c: string): Shape[] => [
  { d: 'M-33 62Q-10 60 14 27L31 34Q28 50 34 64Q35 90 24 113H-24Q-35 90 -33 62Z', fill: c },
  line(c, 'M24 36Q8 70 -26 72M28 50Q12 88 -22 96'),
]
export const keyhole = (c: string, background: string): Shape[] => [
  { d: mirror([0, 27], [14, 25], [20, 46, 34, 62], [35, 90, 24, 113], [0, 113]), fill: c },
  { d: 'M0 36Q15 60 0 84Q-15 60 0 36Z', fill: background },
]
export const openFront = (background: string): Shape => ({ d: 'M0 60L8 66L5 110H-5L-8 66Z', fill: background })
export const offShoulder = (c: string): Shape => ({ d: both((s) => `M${s * 31} 48Q${s * 50} 48 ${s * 50} 64L${s * 35} 68Z`), fill: c })
export const zip = (c: string, from: number, to: number): Shape => trim(c, `M0 ${from}V${to}M-2.5 ${from}H2.5V${from + 7}H-2.5Z`, 1.6)
export const harness = (c: string): Shape => trim(c, both((s) => `M${s * 16} 30L${s * 6} 74L${s * 31} 88M${s * 33} 66L${s * 6} 74`), 2.4)
export const bands = (c: string): Shape => trim(c, 'M-34 72Q0 78 34 72M-31 90Q0 96 31 90M-33 128Q0 134 33 128M-39 148Q0 154 39 148', 1, true)
export const sideLacing = (c: string): Shape => trim(c, both((s) => [118, 127, 136, 145].map((y) => `M${s * 24} ${y}L${s * 34} ${y + 8}M${s * 34} ${y}L${s * 24} ${y + 8}`).join('')), 1.2)
/** Thigh slit, filled with the image area's background. */
export const slash = (hem: number): Shape => ({ d: `M20 ${hem + 1}L26 ${hem - 30}L31 ${hem + 1}Z`, fill: '#f3e6e2' })
export const chain = (c: string): Shape => trim(c, 'M-26 106Q0 122 26 106', 1.3, true)
export const fringe = (c: string, from: number, length: number): Shape => {
  let d = ''
  for (let x = -36; x <= 36; x += 4) d += `M${x} ${from}L${x * 1.08} ${from + length - (Math.abs(x) % 3) * 2}`
  return { d, stroke: c, width: 1.6, allAround: true }
}
export const hipBows = (c: string): Shape => ({ d: [122, 140, 158].map((y) => `M38 ${y}L48 ${y - 5}V${y + 6}ZM38 ${y}L29 ${y - 5}V${y + 6}Z`).join(''), fill: c })
export const openSkirt = (c: string, edge: string): Shape[] => [
  { d: both((s) => `M0 111H${s * 24}Q${s * 44} 134 ${s * 48} 190L${s * 60} 288H${s * 38}Q${s * 34} 170 0 111Z`), fill: c, joinBack: true },
  trim(edge, both((s) => `M0 112Q${s * 34} 170 ${s * 38} 287`), 2),
]
export const train = (c: string): Shape[] => [{ d: 'M-26 116Q-58 190 -62 262Q0 284 62 262Q58 190 26 116Z', fill: c, opacity: 0.4 }]
export const sparkle = (c: string): Shape => ({
  d: Array.from({ length: 34 }, (_, i) => circle(((i * i * 7) % 47) - 23, 80 + i * 2.2, 0.9)).join(''), fill: c, stroke: 'none',
})

export const longSleeves = (c: string): Shape => sleeves(c)
export const wideStraps = (c: string): Shape => trim(c, both((s) => `M${s * 26} 53L${s * 21} 28`), 7)
export const seams = (c: string): Shape => line(c, both((s) => `M${s * 27} 54Q${s * 16} 90 ${s * 14} 113Q${s * 24} 150 ${s * 20} 192`))
export const trousers = (c: string): Shape[] => [
  { d: mirror([0, 111], [24, 111], [39, 130, 38, 158], [40, 286], [9, 286], [5, 160], [0, 152]), fill: c },
  line(c, `M-24.5 117H24.5M0 117V152${both((s) => `M${s * 16} 118Q${s * 24} 170 ${s * 25} 284`)}`),
]
export const trouserBands = (c: string): Shape => trim(c, both((s) => `M${s * 8} 236H${s * 38}M${s * 8} 268H${s * 38}`), 4)
export const pinstripes = (c: string): Shape => ({ ...trim(c, [-28, -21, -14, 14, 21, 28].map((x) => `M${x} 170V284`).join(''), 0.5), opacity: 0.6 })
export const suspenders = (c: string): Shape => trim(c, both((s) => `M${s * 17} 28Q${s * 26} 70 ${s * 17} 116`), 4)
export const sideStripes = (c: string, end = 280): Shape => trim(c, both((s) => `M${s * 35} 134L${s * (end > 200 ? 20 : 39)} ${end}`), 3)
/** `top` is the waistband; a larger number sits lower on the hips. */
export const briefs = (c: string, top = 114): Shape[] => [
  { d: mirror([0, top], [28, top - 2], [37, 128, 37, 134], [14, 144, 7, 170], [0, 170]), fill: c },
  line(c, `M-29 ${top + 4}Q0 ${top + 7} 29 ${top + 4}`),
]
export const epaulettes = (c: string): Shape => trim(c, both((s) => `M${s * 24} 32L${s * 38} 37M${s * 23} 35L${s * 37} 40`), 2)
export const tie = (c: string): Shape => ({ d: 'M-4 56H4L3 63L7 106L0 114L-7 106L-3 63Z', fill: c, stroke: detail(c), width: 0.7, frontOnly: true })
export const ring = (c: string, y: number): Shape => ({ d: circle(0, y, 4), stroke: c, width: 2 })
export const legLacing = (c: string): Shape => trim(c, both((s) => [140, 164, 188, 212, 236, 260].map((y) => {
  const x = 35 - (y - 140) * 0.115
  return `M${s * x} ${y}L${s * (x - 11)} ${y + 12}M${s * (x - 9)} ${y}L${s * (x - 2)} ${y + 12}`
}).join('')), 1.2)
export const buckles = (c: string): Shape => trim(c, [72, 86, 100].map((y) => `M-22 ${y}H22M-3 ${y - 3}H3V${y + 3}H-3Z`).join(''), 2)
export const strapDress = (c: string): Shape[] => [
  trim(c, both((s) => `M${s * 14} 28L${s * 34} 66Q${s * 34} 92 ${s * 24} 112Q${s * 42} 132 ${s * 37} 172`), 3),
  trim(c, 'M-34 64Q0 86 34 64M-34 74Q0 98 34 74M-28 100Q0 108 28 100M-25 112Q0 118 25 112M-34 130Q0 138 34 130M-39 142Q0 150 39 142M-39 154Q0 162 39 154M-38 166Q0 174 38 166', 6.5),
]
export const panelSkirt = (c: string, width = 22): Shape[] => [
  { d: `M-24 111H24Q36 124 38 138Q${width + 6} 150 ${width} 178L${width + 4} 288H${-width - 4}L${-width} 178Q${-width - 6} 150 -38 138Q-36 124 -24 111Z`, fill: c },
  line(c, `M-8 118Q-12 200 -10 286M8 118Q12 200 10 286`),
]
export const feathers = (c: string, y: number, width: number): Shape => {
  let d = ''
  for (let x = -width; x <= width; x += 3) d += `M${x} ${y - 5}Q${x + 3} ${y} ${x - 1} ${y + 7}M${x} ${y + 5}Q${x - 3} ${y} ${x + 2} ${y - 6}`
  return { d, stroke: c, width: 1.8, opacity: 0.85, allAround: true }
}
export const cap = (c: string, badge: string, medical = false): Shape[] => as('cap', [
  { d: 'M6 18Q0 4 22 2Q44 4 38 18Z', fill: c },
  { d: 'M7 17H37V23H7Z', fill: c, stroke: detail(c), width: 0.6 },
  { d: 'M5 23H39Q34 31 22 31Q10 31 5 23Z', fill: c, stroke: detail(c), width: 0.6 },
  { d: medical ? 'M20 8H24V11H27V15H24V18H20V15H17V11H20Z' : circle(22, 12, 3.5), fill: badge },
])
export const pillbox = (c: string, edge: string): Shape[] => as('pillbox', [{ d: 'M8 8Q22 2 36 8V24Q22 30 8 24Z', fill: c }, trim(edge, 'M8 22Q22 28 36 22', 2)])
export const chefHat = (c: string): Shape[] => as('chefHat', [{ d: 'M11 22Q-2 16 6 7Q12 1 18 5Q24 -3 31 5Q43 3 41 14Q40 20 33 22V34H11Z', fill: c }, line(c, 'M11 26H33M18 22V12M26 22V12')])
export const gloves = (c: string): Shape[] => as('gloves', [
  { d: 'M2 34V16Q0 4 9 4Q19 4 18 15L16 24V34ZM26 34V24L24 15Q23 4 33 4Q42 4 40 16V34Z', fill: c },
  line(c, 'M2 28H16M26 28H40'),
])

export const hipKnot = (c: string): Shape[] => [{ d: 'M-6 116L-16 158L-4 160L0 122L6 160L17 157L6 116Z', fill: c, frontOnly: true }, line(c, 'M-6 111H6V122H-6Z')]
export const hipStripes = (c: string): Shape => trim(c, 'M-33 126Q0 138 33 126M-39 140Q0 152 39 140M-38 154Q0 166 38 154', 4)

export const bandeau = (c: string): Shape => ({ d: 'M-33 54Q0 62 33 54Q37 70 32 84Q0 78 -32 84Q-37 70 -33 54Z', fill: c })
export const sideBows = (c: string): Shape => ({ d: both((s) => `M${s * 35} 124L${s * 47} 116V130ZM${s * 35} 124L${s * 43} 142L${s * 37} 143Z`), fill: c })

interface Mark { d: string; fill?: string; stroke?: string; width?: number }

/** Repeating fabric tiles, shared by the flat drawings and the 3D view. */
export const fabrics: Record<NonNullable<Shape['texture']>, { size: number; marks: Mark[] }> = {
  lace: { size: 7, marks: [{ d: 'M3.5 .8Q6 3.5 3.5 6.2Q1 3.5 3.5 .8M0 0L1.5 1.5M7 7L5.5 5.5', stroke: '#a8979b', width: 0.7 }] },
  plaid: {
    size: 16,
    marks: [
      { d: 'M4 0V16M0 4H16', stroke: '#a9182bbf', width: 4 },
      { d: 'M12 0V16M0 12H16', stroke: '#f2e8d5cc', width: 0.8 },
    ],
  },
  sequin: { size: 6, marks: [{ d: circle(1.5, 1.5, 1.1), fill: '#c5a052' }, { d: circle(4.5, 4.5, 1.1), fill: '#7d6636' }] },
  leopard: { size: 14, marks: [{ d: 'M2 3Q5 0 7 3M8 5Q8 8 4 7M10 9Q13 8 13 11M12 13Q9 14 9 11', stroke: '#2f1c10', width: 1.8 }] },
  fishnet: { size: 5, marks: [{ d: 'M0 0L5 5M5 0L0 5', stroke: '#1c1a1c', width: 0.6 }] },
}

/** Plain shop mannequin for the 3D view, sized to sit just inside the garments. */
export const mannequin = (c: string): Shape[] => [
  {
    d: mirror(
      [0, 24], [7, 24], [9, 31], [31, 37], [29, 56], [32, 70], [31, 92, 22, 113], [34, 130, 34, 152], [31, 178, 28, 200],
      [26, 232, 21, 256], [19, 280], [19.5, 292, 16, 292], [13, 292, 13, 280], [13, 256], [10, 215], [4, 158], [0, 142],
    ),
    fill: c,
  },
  { d: both((s) => `M${s * 27} 36Q${s * 42} 37 ${s * 46} 66L${s * 53} 126Q${s * 54} 141 ${s * 49} 141Q${s * 45} 140 ${s * 45} 127L${s * 38} 78Q${s * 34} 62 ${s * 27} 56Z`), fill: c },
  { d: 'M-7 32L-7 10Q-13 2 -13 -8Q-12 -26 0 -26Q12 -26 13 -8Q13 2 7 10L7 32Z', fill: c },
]

/** Straps that cross or hold an open back. */
export const backStraps: Partial<Record<OutfitBack['top'], (c: string) => Shape>> = {
  tied: (c) => trim(c, 'M-31 60L-13 26Q0 33 13 26L31 60M0 30L-9 48M0 30L8 50', 2.4),
  strings: (c) => trim(c, 'M-31 60L-13 26Q0 33 13 26L31 60M-34 76Q0 84 34 76M0 80L-9 100M0 80L8 102', 2),
  single: (c) => trim(c, 'M-34 70Q0 76 34 70', 4),
  cross: (c) => trim(c, 'M-20 30L29 84M20 30L-29 84', 4),
  laced: (c) => trim(detail(c), 'M-9 48L9 60M9 48L-9 60M-9 62L9 74M9 62L-9 74M-9 76L9 88M9 76L-9 88M-9 90L9 102M9 90L-9 102', 1.4),
  band: (c) => trim(c, 'M-35 80Q0 84 35 80', 6),
}

/** Extra shapes on the back; `hem` is the bottom edge of the skirt, `covered` means one closed piece from the shoulders down. */
export const backDetails: Partial<Record<OutfitBack['details'][number], (c: string, hem: number, covered: boolean) => Shape[]>> = {
  zip: (_, hem, covered) => {
    const from = covered ? 58 : 117
    return [trim('#9fa2a8', `M0 ${from}V${Math.min(hem - 8, 150)}M-2.5 ${from}H2.5V${from + 7}H-2.5Z`, 1.6)]
  },
  goldZip: (c, hem) => [trim('#c5a052', `M0 54V${hem - 1}M-2.5 54H2.5V62H-2.5Z`, 2.2)],
  seam: (c, hem) => [line(c, `M0 118V${Math.min(hem - 3, 150)}`, 1)],
  vent: (_, hem) => [{ d: `M-4 ${hem}L0 ${hem - 28}L4 ${hem}Z`, fill: '#f3e6e2' }],
  pockets: (c) => [line(c, both((s) => `M${s * 9} 130H${s * 25}V143L${s * 17} 148L${s * 9} 143Z`), 1)],
  yoke: (c) => [line(c, 'M-32 50Q0 56 32 50', 1)],
  hipYoke: (c) => [line(c, 'M-33 122L0 129L33 122', 1)],
  cinch: (c) => [trim(detail(c), 'M-24 106H24', 2.2), trim('#c5a052', 'M-4 102H4V110H-4Z', 1.6)],
  scrunch: (c) => [line(c, `M0 118V150${[122, 128, 134, 140, 146].map((y) => `M-7 ${y - 2}Q0 ${y + 3} 7 ${y - 2}`).join('')}`, 1)],
  gathers: (c) => [line(c, [104, 109, 114, 119].map((y) => `M-15 ${y - 2}Q0 ${y + 5} 15 ${y - 2}`).join(''), 1)],
  pleats: (c, hem) => [line(c, both((s) => [6, 16, 26].map((x) => `M${s * x * 0.7} 116L${s * x * 1.6} ${hem - 6}`).join('')), 1)],
  kickPleat: (c, hem) => [line(c, `M-4 ${hem - 1}L0 ${hem - 22}L4 ${hem - 1}`, 1.2)],
  bow: () => [{ d: 'M0 112L-20 102V122ZM0 112L20 102V122ZM0 112L-11 148L-3 150ZM0 112L11 148L3 150Z', fill: '#fbfaf7', stroke: '#5b474b', width: 0.6 }],
  tie: (c) => [{ d: 'M0 113L-13 107V119ZM0 113L13 107V119ZM0 113L-8 150L-2 152ZM0 113L8 146L2 148Z', fill: c, stroke: detail(c), width: 0.8 }],
  bustle: (c) => [
    ...[150, 138, 126].map((y) => ({ d: `M-20 116H20L26 ${y}Q18 ${y + 7} 13 ${y}Q6 ${y + 7} 0 ${y}Q-6 ${y + 7} -13 ${y}Q-18 ${y + 7} -26 ${y}Z`, fill: c, stroke: detail(c), width: 1 })),
    { d: 'M0 114L-16 106V122ZM0 114L16 106V122Z', fill: '#1c1a1c', stroke: '#b5a5a6', width: 0.6 },
  ],
  buttons: (c) => [{ d: Array.from({ length: 10 }, (_, i) => circle(0, 58 + i * 9, 1.5)).join(''), fill: detail(c) }],
  lacedSeat: (c) => [trim(detail(c), 'M-6 116L6 124M6 116L-6 124M-6 126L6 134M6 126L-6 134', 1.4)],
  chaps: (c) => [trim(detail(c), 'M-30 122Q-22 150 -5 158M30 122Q22 150 5 158M-30 122H30', 1.4)],
}

/** Closes a mesh back except for one opening. */
export const meshKeyhole: Shape = { d: 'M0 52Q17 74 0 98Q-17 74 0 52Z', fill: '#f3e6e2' }
