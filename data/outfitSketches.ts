import * as s from '../utils/sketch.ts'
import type { Shape } from '../utils/sketch'

export interface Sketch {
  garment: Shape[]
  shoes: Shape[]
  /** Up to three small items, stacked top to bottom beside the garment. */
  extras: Shape[][]
}

const white = '#fbfaf7'
const black = '#1c1a1c'
const gold = '#c5a052'
const silver = '#9fa2a8'
const champagne = '#e3cfae'
const navy = '#1f2b49'
const nude = '#d9b598'
const cherry = '#a9182b'
const burgundy = '#6b1b30'
const deepRed = '#7f0f20'
const pearl = '#f1ebe0'
const beige = '#d5c1a3'
const cream = '#f2e8d5'
const emerald = '#0f6b4f'
const pink = '#e0357f'
const cobalt = '#1f48c4'
const violet = '#5b2a86'
const tangerine = '#ee7a2b'
const turquoise = '#1fa9a8'
const lemon = '#f4d644'
const scarlet = '#c8142b'
const blush = '#e9b8b0'
const roseGold = '#c98f7c'
/** Matches the image area behind the drawing, so openings read as bare. */
const card = '#f3e6e2'
const soft = '#302d30'

/** Keyed by outfit id. An outfit without an entry falls back to its color swatches. */
export const outfitSketches: Record<string, Sketch> = {
  'outfit-01': {
    garment: [...s.stockings(black, 'band'), ...s.blouse(white, 82), s.buttons('#d8cfc4', 92, 108), ...s.pencil(black, 174)],
    shoes: s.stiletto(black),
    extras: [s.earrings(silver), s.necklace(silver)],
  },
  'outfit-02': {
    garment: [...s.stockings(black, 'band'), ...s.pencil(black, 176), s.camisole(soft), ...s.blazer(black), s.buttons(gold, 104, 114)],
    shoes: s.stiletto(black),
    extras: [s.earrings(gold)],
  },
  'outfit-03': {
    garment: [s.sweetheartSleeves(cherry), ...s.flared(cherry), ...s.bodice(cherry), s.sweetheartTrim(white), s.buttons(gold, 70, 106)],
    shoes: s.platform(black),
    extras: [s.bow(cherry), s.earrings(gold)],
  },
  'outfit-04': {
    garment: [...s.asymmetric(champagne), s.straps(champagne), ...s.bodice(champagne)],
    shoes: s.strappy(nude),
    extras: [s.necklace(gold), s.earrings(gold), s.clutch(champagne, gold)],
  },
  'outfit-05': {
    garment: [...s.stockings(black), s.sweetheartSleeves(white, true), ...s.ruffles(black, white), ...s.bodice(black), s.sweetheartTrim(white, 3), ...s.apron(white)],
    shoes: s.platform(black),
    extras: [s.headpiece(white), s.choker(black)],
  },
  'outfit-06': {
    garment: [...s.stockings(nude), ...s.pencil(navy), ...s.uniform(navy), s.piping(white), s.buttons(gold, 60, 104), ...s.openJacket(navy, white), ...s.scarf(cherry)],
    shoes: s.stiletto(navy),
    extras: [s.handbag(navy, gold)],
  },
  'outfit-07': {
    garment: [...s.stockings(black), ...s.pencil('#4a4b50', 186), s.camisole(black), ...s.blouse(white, 70), ...s.belt(black, silver, 5), ...s.openJacket(black, soft)],
    shoes: s.stiletto(black),
    extras: [s.watch(black, white), s.handbag(black, silver)],
  },
  'outfit-08': {
    garment: [...s.stockings(black, 'lace'), ...s.blouse(champagne, 84), ...s.pencil(black, 174), ...s.waistcoat(black), s.buttons(gold, 92, 114)],
    shoes: s.stiletto(black),
    extras: [s.earrings(pearl), s.necklace(silver)],
  },
  'outfit-09': {
    garment: [...s.pencil(black, 172), s.straps(black), ...s.bodice(black), s.sidePanels('#3b373b')],
    shoes: s.boot(black, false, -58),
    extras: [s.choker(black), s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-10': {
    garment: [...s.gown(deepRed), ...s.bodice(deepRed)],
    shoes: s.stiletto(deepRed),
    extras: [s.earrings(silver), s.necklace(silver), s.clutch(deepRed, silver)],
  },
  'outfit-11': {
    garment: [...s.stockings(black), ...s.pencil(burgundy), ...s.uniform(burgundy), s.collar(burgundy), s.buttons(gold, 60, 104), ...s.openJacket(burgundy, gold), s.nameplate(gold)],
    shoes: s.stiletto(black),
    extras: [s.watch(gold, white)],
  },
  'outfit-12': {
    garment: [...s.asymmetric(black, 6, 'sequin'), s.straps(black), ...s.bodice(black, 'sequin'), s.sidePanels(gold), s.sweetheartTrim(gold)],
    shoes: s.platform(black),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-13': {
    garment: [...s.socks(white), ...s.blouse(white, 54), s.buttons('#d8cfc4', 62, 106), ...s.flared(navy, 186, 'plaid'), ...s.cardigan(navy), ...s.belt(black, gold, 5)],
    shoes: s.maryJane(black),
    extras: [s.glasses(black), s.necklace(gold)],
  },
  'outfit-14': {
    garment: [...s.stockings(nude), ...s.pencil(beige, 176), ...s.waistcoat(beige), s.buttons(gold, 92, 114)],
    shoes: s.stiletto(nude),
    extras: [s.earrings(gold), s.necklace(gold), s.handbag('#b99b78', gold)],
  },
  'outfit-15': {
    garment: [...s.stockings(black), ...s.flared(black, 180), s.straps(black), ...s.bodice(black), s.sidePanels('#4a4449', 'lace')],
    shoes: s.strappy(black),
    extras: [s.necklace(silver)],
  },
  'outfit-16': {
    garment: [...s.slitSkirt(cream), ...s.blouse(cream, 86).slice(1, 3), ...s.wrap('#e4d3b5')],
    shoes: s.stiletto(nude),
    extras: [s.earrings(silver), s.bracelet(gold), s.handbag('#b99b78', gold)],
  },
  'outfit-17': {
    garment: [...s.leggings(black), ...s.cropTop(black), ...s.sportsJacket(soft)],
    shoes: s.sneaker(black, white),
    extras: [s.watch(black, '#4a4b50')],
  },
  'outfit-18': {
    garment: [...s.stockings(black, 'band'), ...s.asymmetric(soft, 14, 'lace'), ...s.asymmetric(black, 4), s.straps(black), ...s.bodice(black), s.sidePanels('#3b2f3a'), s.sweetheartTrim('#6b5c66'), s.lacing(silver)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-19': {
    garment: [...s.stockings(black), ...s.blazer(black, 184), s.buttons(gold, 130, 152, 9), ...s.belt('#3b373b', gold, 13)],
    shoes: s.boot(black, false, -46),
    extras: [s.necklace(gold), s.handbag(black, gold)],
  },
  'outfit-20': {
    garment: [...s.stockings(black, 'band'), ...s.pencil(black, 172), s.camisole(black), ...s.looseShirt(white), s.buttons('#d8cfc4', 96, 140)],
    shoes: s.stiletto(black),
    extras: [s.earrings(silver), s.necklace(silver)],
  },
  'outfit-21': {
    garment: [...s.gown(emerald, '#08402f'), ...s.plunge(emerald)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.clutch(gold, white)],
  },
  'outfit-22': {
    garment: [...s.pencil(pink, 172), s.ruching(pink), ...s.bodice(pink), s.cutouts(card)],
    shoes: s.platform(silver),
    extras: [s.rings(silver), s.bracelet(silver)],
  },
  'outfit-23': {
    garment: [...s.halterTop(cobalt), ...s.pencil(cobalt, 166), { d: 'M-26 104Q0 118 26 104', stroke: silver, width: 1.2 }],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver)],
  },
  'outfit-24': {
    garment: [...s.stockings(black, 'band'), ...s.pencil(black, 174), { d: 'M22 176L27 148L32 176Z', fill: card }, ...s.bodice(violet), s.lacing(black)],
    shoes: s.boot(black, false, -58),
    extras: [s.choker(violet)],
  },
  'outfit-25': {
    garment: [...s.bikiniTop(tangerine), ...s.sarong(tangerine)],
    shoes: s.sandal(gold),
    extras: [s.necklace(gold), s.rings(gold)],
  },
  'outfit-26': {
    garment: [...s.swimsuit(turquoise, gold), ...s.meshRobe(white)],
    shoes: s.wedge(white, beige),
    extras: [s.sunglasses(black), s.bracelet(gold)],
  },
  'outfit-27': {
    garment: [...s.tieTop(lemon), ...s.shorts('#5c7fa6')],
    shoes: s.wedge(white, beige),
    extras: [s.sunglasses('#a8643c'), s.necklace(gold)],
  },
  'outfit-28': {
    garment: [...s.asymmetric('#bfc1c5'), ...s.halterTop('#bfc1c5').slice(0, 1), ...s.bodice('#bfc1c5').slice(0, 1), s.cowl('#bfc1c5')],
    shoes: s.stiletto(silver),
    extras: [s.earrings(silver), s.clutch('#d9dbde', silver)],
  },
  'outfit-29': {
    garment: [...s.stockings(black, 'band'), s.sweetheartSleeves(scarlet), ...s.pencil(scarlet, 176, 'lace'), ...s.bodice(scarlet, 'lace'), s.sweetheartTrim(scarlet)],
    shoes: s.stiletto(scarlet),
    extras: [s.choker(black)],
  },
  'outfit-30': {
    garment: [...s.slitSkirt(blush), s.straps(blush), ...s.bodice(blush), s.sweetheartTrim(white), ...s.robe(roseGold)],
    shoes: s.stiletto(blush),
    extras: [s.necklace(roseGold), s.earrings(silver)],
  },
  'outfit-31': {
    garment: [...s.halterTop('#a4d92b'), ...s.shorts('#a4d92b'), s.fishnetDress(black)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-32': {
    garment: [...s.cropTop('#f0569b'), s.zip(silver, 54, 90), ...s.pencil('#f0569b', 162)],
    shoes: s.platform(silver),
    extras: [s.rings(silver), s.clutch(silver, white)],
  },
  'outfit-33': {
    garment: [...s.stockings(black, 'fishnet'), ...s.shorts(black), ...s.bodice('#c2142a'), s.lacing(black)],
    shoes: s.boot(black, false, -24),
    extras: [s.choker(black), s.bracelet(silver)],
  },
  'outfit-34': {
    garment: [...s.stockings(black), ...s.plunge(black), ...s.pencil('#c98f4e', 164, 'leopard')],
    shoes: s.stiletto(black),
    extras: [s.rings(gold)],
  },
  'outfit-35': {
    garment: [...s.halterTop('#fbfaf7').slice(0, 1), ...s.flared('#fbfaf7', 160), s.chain(gold)],
    shoes: s.platform(white),
    extras: [s.rings(gold), s.necklace(gold)],
  },
  'outfit-36': {
    garment: [...s.pencil('#5c7fa6', 166), s.fringe(white, 165, 5), s.slash(166), ...s.bodice('#5c7fa6'), s.buttons(gold, 74, 106), ...s.belt('#b07c4b', gold, 6)],
    shoes: s.boot('#b07c4b', false, -46),
    extras: [s.necklace(gold)],
  },
  'outfit-37': {
    garment: [...s.halterTop('#c5a052').slice(0, 1).map((shape) => ({ ...shape, texture: 'sequin' as const })), s.cowl('#c5a052'), ...s.pencil(black, 168)],
    shoes: s.strappy(black),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-38': {
    garment: [...s.halterTop('#9b3fe0'), s.harness(black), ...s.shorts('#9b3fe0'), s.sideLacing(black)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-39': {
    garment: [...s.stockings(black, 'band'), ...s.bikiniTop(black).map((shape) => ({ ...shape, texture: shape.fill ? 'lace' as const : undefined })), ...s.shorts(black), ...s.robe('#6b1b30')],
    shoes: s.stiletto(black),
    extras: [s.necklace(gold)],
  },
  'outfit-40': {
    garment: [...s.leggings('#0e7c86'), ...s.plunge('#0e7c86'), s.zip(silver, 104, 134), ...s.belt(black, silver, 8)],
    shoes: s.stiletto(black),
    extras: [s.choker(black)],
  },
  'outfit-41': {
    garment: [...s.pencil('#d0112b', 170), s.straps('#d0112b'), ...s.bodice('#d0112b'), s.zip(silver, 62, 160)],
    shoes: s.boot(black, false, -58),
    extras: [s.choker(black), s.rings('#d0112b')],
  },
  'outfit-42': {
    garment: [...s.gown('#1c1a1c', '#4a4449'), ...s.plunge('#1c1a1c'), s.cutouts(card)],
    shoes: s.strappy(black),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-43': {
    garment: [...s.pencil('#c5a052', 168), s.ruching('#c5a052'), ...s.plunge('#c5a052')],
    shoes: s.platform(gold),
    extras: [s.necklace(gold), s.clutch(gold, white)],
  },
  'outfit-44': {
    garment: [...s.stockings(black, 'fishnet'), ...s.pencil('#e4ee3a', 168), s.ruching('#e4ee3a'), ...s.tube('#e4ee3a')],
    shoes: s.platform(black),
    extras: [s.rings(silver)],
  },
  'outfit-45': {
    garment: [...s.gown('#5a1226', '#2e0812'), ...s.bodice('#5a1226'), s.openFront(card), s.lacing(black)],
    shoes: s.stiletto('#5a1226'),
    extras: [s.choker(black), s.earrings('#5a1226')],
  },
  'outfit-46': {
    garment: [...s.pencil('#fbfaf7', 168), ...s.tube('#fbfaf7'), s.straps('#fbfaf7'), s.bands('#cfc5bd'), s.sideLacing(silver)],
    shoes: s.boot(white, false, -58),
    extras: [s.choker(white), s.earrings(silver)],
  },
  'outfit-47': {
    garment: [...s.stockings(black, 'fishnet'), ...s.pencil('#c98f4e', 166, 'leopard'), s.straps(black), ...s.bodice('#c98f4e', 'leopard'), s.sweetheartTrim(black, 3)],
    shoes: s.stiletto('#d0112b'),
    extras: [s.rings(gold)],
  },
  'outfit-48': {
    garment: [...s.pencil('#17379b', 160), s.fringe('#17379b', 122, 70), s.straps('#17379b'), ...s.bodice('#17379b'), s.chain(silver)],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver)],
  },
  'outfit-49': {
    garment: [...s.flared('#c81d86', 166), ...s.plunge('#c81d86')],
    shoes: s.platform('#c81d86'),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-50': {
    garment: [...s.stockings(black, 'band'), ...s.bikiniTop(black).slice(1), ...s.shorts(black).slice(0, 1), s.fishnetDress(black)],
    shoes: s.platform(black),
    extras: [s.necklace(silver)],
  },
  'outfit-51': {
    garment: [...s.slitSkirt('#b4643a'), s.straps('#b4643a'), ...s.bodice('#b4643a').slice(0, 1), s.cowl('#b4643a')],
    shoes: s.stiletto('#b4643a'),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-52': {
    garment: [...s.stockings(black, 'band'), ...s.openSkirt('#4e2391', '#c5a052'), ...s.bodice('#4e2391'), s.sweetheartTrim(gold), s.lacing(gold)],
    shoes: s.stiletto(gold),
    extras: [s.necklace(gold), s.earrings(gold)],
  },
  'outfit-53': {
    garment: [...s.pencil('#f2705f', 168), ...s.tube('#f2705f'), s.offShoulder('#f2705f'), s.hipBows('#f2705f')],
    shoes: s.platform('#d9b598'),
    extras: [s.sunglasses(gold), s.bracelet(gold)],
  },
  'outfit-54': {
    garment: [...s.pencil('#8fd9bd', 168), ...s.keyhole('#8fd9bd', card)],
    shoes: s.stiletto(white),
    extras: [s.earrings(silver), s.clutch(white, silver)],
  },
  'outfit-55': {
    garment: [...s.stockings(black, 'fishnet'), ...s.ruffles('#d0112b', black), ...s.bodice('#d0112b'), s.offShoulder('#d0112b'), s.sidePanels(black), s.sweetheartTrim(black), s.lacing(black)],
    shoes: s.boot(black, false, -24),
    extras: [s.choker(black), s.bow('#d0112b')],
  },
  'outfit-56': {
    garment: [...s.stockings(black), ...s.blazer('#4b2e22', 178), s.slash(178), ...s.belt(black, gold, 12)],
    shoes: s.boot(black, false, -46),
    extras: [s.watch(gold, white)],
  },
  'outfit-57': {
    garment: [...s.asymmetric('#0b6e8c', 4), ...s.oneShoulder('#0b6e8c'), s.cutouts(card)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-58': {
    garment: [...s.gown('#f4ecdb', '#cdbd9f'), ...s.plunge('#f4ecdb'), s.offShoulder('#f4ecdb'), ...s.belt('#e0d0b0', '#f4ecdb', 7)],
    shoes: s.stiletto('#d9b598'),
    extras: [s.earrings('#f1ebe0'), s.necklace(gold)],
  },
  'outfit-59': {
    garment: [...s.pencil('#5b6068', 170), s.slash(170), s.straps(silver), ...s.bodice('#5b6068'), s.harness(black), ...s.belt(black, silver, 6)],
    shoes: s.boot(black, false, -58),
    extras: [s.choker(black), s.bracelet(silver)],
  },
  'outfit-60': {
    garment: [...s.train('#b79be0'), ...s.pencil('#b79be0', 158), ...s.plunge('#b79be0'), s.sparkle(white)],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-61': {
    garment: [...s.stockings(white, 'band'), ...s.pencil('#fbfaf7', 172), ...s.uniform('#fbfaf7'), s.collar('#fbfaf7'), s.piping('#c8142b', 171), s.zip(silver, 58, 106)],
    shoes: s.stiletto('#c8142b'),
    extras: [s.cap('#fbfaf7', '#c8142b', true), s.watch('#c8142b', white)],
  },
  'outfit-62': {
    garment: [...s.uniform('#1f2b49'), s.collar('#1f2b49'), ...s.shorts('#1f2b49'), s.nameplate('#c5a052'), s.buttons(silver, 60, 100), ...s.belt(black, silver, 9)],
    shoes: s.boot(black, false, -46),
    extras: [s.cap('#1f2b49', '#c5a052'), s.sunglasses(silver)],
  },
  'outfit-63': {
    garment: [...s.stockings(black), ...s.blouse('#fbfaf7', 78), s.epaulettes(gold), ...s.pencil(black, 180), s.tie(black)],
    shoes: s.stiletto(black),
    extras: [s.cap(black, gold), s.watch(gold, white)],
  },
  'outfit-64': {
    garment: [...s.halterTop('#1c1a1c'), ...s.trousers('#b07c4b'), s.trouserBands('#e8dc7a'), s.suspenders('#c8142b')],
    shoes: s.boot(black, true, -24),
    extras: [s.cap('#c8142b', gold)],
  },
  'outfit-65': {
    garment: [...s.tieTop('#5e6440'), ...s.shorts('#5e6440'), ...s.belt('#b07c4b', gold, 6)],
    shoes: s.boot(black, true, -30),
    extras: [s.necklace(silver), s.cap('#5e6440', '#b07c4b')],
  },
  'outfit-66': {
    garment: [...s.stockings(nude), ...s.blazer('#fbfaf7', 172), s.buttons(gold, 126, 150, -9), s.buttons(gold, 126, 150, 9), s.epaulettes(gold), ...s.belt('#1f2b49', gold, 9)],
    shoes: s.stiletto('#1f2b49'),
    extras: [s.cap('#fbfaf7', '#c5a052')],
  },
  'outfit-67': {
    garment: [...s.stockings(black, 'fishnet'), ...s.tieTop('#6b1b30').slice(0, 2), s.buttons(gold, 66, 80, -10), s.buttons(gold, 66, 80, 10), ...s.pencil('#6b1b30', 166), s.hemTrim(gold, 166)],
    shoes: s.platform(black),
    extras: [s.pillbox('#6b1b30', '#c5a052')],
  },
  'outfit-68': {
    garment: [...s.leggings('#fbfaf7'), s.sideStripes('#c8142b'), ...s.cropTop('#fbfaf7'), ...s.openJacket('#fbfaf7', '#c8142b'), ...s.belt('#c8142b', white, 6)],
    shoes: s.boot('#fbfaf7', false, -20),
    extras: [s.cap('#c8142b', '#fbfaf7')],
  },
  'outfit-69': {
    garment: [...s.shorts(black), ...s.blouse('#fbfaf7', 66), s.buttons(black, 74, 104, -9), s.buttons(black, 74, 104, 9), { ...s.apron(black)[0]!, texture: undefined }, s.apron(black)[1]!, ...s.scarf('#c8142b')],
    shoes: s.platform(black),
    extras: [s.chefHat('#fbfaf7')],
  },
  'outfit-70': {
    garment: [...s.pencil('#0e7c86', 172), s.slash(172), ...s.plunge('#0e7c86'), s.offShoulder('#0e7c86'), ...s.belt(white, '#0e7c86', 5)],
    shoes: s.sandal(white),
    extras: [s.necklace(silver)],
  },
  'outfit-71': {
    garment: [...s.trousers('#0f6b4f'), ...s.blazer('#0f6b4f', 136), s.buttons(gold, 112, 114)],
    shoes: s.stiletto(black),
    extras: [s.necklace(gold), s.clutch(black, gold)],
  },
  'outfit-72': {
    garment: [...s.pencil('#2347b5', 194), ...s.tube('#2347b5'), s.wideStraps('#2347b5'), s.seams('#2347b5')],
    shoes: s.stiletto('#d9b598'),
    extras: [s.earrings(gold), s.watch(gold, white)],
  },
  'outfit-73': {
    garment: [...s.oneShoulder('#1c1a1c'), ...s.pencil('#f2e8d5', 192), s.slash(192)],
    shoes: s.strappy(black),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-74': {
    garment: [...s.slitSkirt('#c09a6b'), ...s.plunge('#c09a6b'), s.offShoulder('#c09a6b'), ...s.belt('#4b2e22', gold, 7)],
    shoes: s.stiletto('#4b2e22'),
    extras: [s.rings(gold), s.handbag('#b07c4b', gold)],
  },
  'outfit-75': {
    garment: [...s.trousers('#4a4b50'), ...s.waistcoat('#4a4b50'), s.buttons(silver, 92, 114), s.pinstripes(white)],
    shoes: s.stiletto(black),
    extras: [s.watch(silver, white), s.clutch(black, silver)],
  },
  'outfit-76': {
    garment: [...s.bikiniTop(black).slice(1), ...s.blouse(black, 54).map((shape) => ({ ...shape, opacity: 0.55 })), ...s.scarf(black), ...s.pencil('#5e2750', 190)],
    shoes: s.stiletto(black),
    extras: [s.sunglasses(black), s.rings(gold)],
  },
  'outfit-77': {
    garment: [...s.stockings(black, 'band'), ...s.blouse('#a9c7e0', 70), s.buttons(white, 80, 108), ...s.pencil('#b9b6b4', 172)],
    shoes: s.stiletto(black),
    extras: [s.glasses(black), s.necklace(silver)],
  },
  'outfit-78': {
    garment: [...s.pencil('#f2e8d5', 198), ...s.keyhole('#f2e8d5', card), ...s.robe('#c09a6b')],
    shoes: s.sneaker(white, '#d9d3cb'),
    extras: [s.watch(black, white), s.clutch('#c09a6b', gold)],
  },
  'outfit-79': {
    garment: [...s.leggings(black), ...s.blouse('#a9482a', 84), ...s.belt(black, gold, 5)],
    shoes: s.stiletto('#c98f4e'),
    extras: [s.necklace(gold), s.bracelet(gold)],
  },
  'outfit-80': {
    garment: [...s.bodice('#e3cfae'), s.sweetheartTrim(white), ...s.pencil('#e9b8b0', 168), ...s.sportsJacket('#e9b8b0').slice(0, 2)],
    shoes: s.stiletto('#d9b598'),
    extras: [s.earrings(pearl), s.handbag('#e9b8b0', gold)],
  },
  'outfit-81': {
    garment: [...s.flared('#fbfaf7', 162), ...s.halterTop('#fbfaf7').slice(0, 1), { d: 'M-30 86H30L24 113H-24Z', fill: '#fbfaf7' }, s.bands('#cfc5bd')],
    shoes: s.sneaker(white, '#cfc5bd'),
    extras: [s.bracelet(gold), s.bracelet(white)],
  },
  'outfit-82': {
    garment: [...s.leggings('#b79be0'), ...s.halterTop('#b79be0')],
    shoes: s.sandal(silver),
    extras: [s.bracelet(silver)],
  },
  'outfit-83': {
    garment: [...s.cropTop('#c8142b'), ...s.shorts('#c8142b'), s.sideStripes(white, 156), ...s.robe(black)],
    shoes: s.boot(black, true, -24),
    extras: [s.gloves('#c8142b')],
  },
  'outfit-84': {
    garment: [...s.halterTop('#f2705f'), ...s.briefs('#f2705f')],
    shoes: s.sandal(white),
    extras: [s.sunglasses(silver), s.bracelet('#f2705f')],
  },
  'outfit-85': {
    garment: [...s.cropTop('#7fe03a'), ...s.briefs('#7fe03a'), { d: 'M-9 96H9V107H-9Z', fill: white }],
    shoes: s.sneaker('#7fe03a', black),
    extras: [s.watch(black, '#4a4b50')],
  },
  'outfit-86': {
    garment: [...s.halterTop('#1c1a1c'), s.harness('#6b5c66'), ...s.briefs('#1c1a1c'), s.chain(silver)],
    shoes: s.platform(silver),
    extras: [s.bracelet(black)],
  },
  'outfit-87': {
    garment: [...s.shorts('#1c5bf0'), ...s.uniform('#1c5bf0'), s.piping(white, 156), s.zip(silver, 44, 110)],
    shoes: s.sneaker(white, '#1c1a1c'),
    extras: [s.sunglasses(silver), s.gloves(white)],
  },
  'outfit-88': {
    garment: [...s.socks('#f0569b'), ...s.shorts(black), ...s.tube('#f0569b').slice(0, 0), ...s.tieTop('#f0569b').slice(0, 2)],
    shoes: s.sneaker(white, '#cfc5bd'),
    extras: [s.rings(gold), s.bracelet('#f0569b')],
  },
  'outfit-89': {
    garment: [...s.leggings('#4a4b50'), ...s.halterTop('#ec6b25'), ...s.belt(black, silver, 13)],
    shoes: s.sneaker(black, white),
    extras: [s.bracelet(black), s.watch(black, '#4a4b50')],
  },
  'outfit-90': {
    garment: [s.longSleeves('#1fa9a8'), ...s.swimsuit('#1fa9a8', white).slice(0, 1), s.zip(white, 100, 122)],
    shoes: s.sandal('#b07c4b'),
    extras: [s.necklace(white), s.watch('#b07c4b', white)],
  },
  'outfit-91': {
    garment: [...s.bikiniTop('#1c1a1c'), s.ring(silver, 79), ...s.leggings('#1c1a1c'), s.legLacing(silver)],
    shoes: s.platform(black),
    extras: [s.choker(silver), s.rings(silver)],
  },
  'outfit-92': {
    garment: [...s.bikiniTop(black).slice(1), { ...s.longSleeves('#f0569b'), opacity: 0.55, texture: 'fishnet' }, { ...s.uniform('#f0569b')[1]!, opacity: 0.45, texture: 'fishnet' }, ...s.pencil(black, 160)],
    shoes: s.boot(black, false, -58),
    extras: [s.choker(black), s.sunglasses('#f0569b')],
  },
  'outfit-93': {
    garment: [...s.stockings(black, 'fishnet'), ...s.plunge('#d0112b'), s.lacing(black), ...s.shorts(black)],
    shoes: s.stiletto('#d0112b'),
    extras: [s.bracelet(silver), s.choker(black)],
  },
  'outfit-94': {
    garment: [s.straps('#c3a8e6'), ...s.halterTop('#c3a8e6').slice(0, 1), s.sweetheartTrim(black), ...s.shorts('#c3a8e6'), ...s.robe(black)],
    shoes: s.strappy(black),
    extras: [s.necklace(silver)],
  },
  'outfit-95': {
    garment: [...s.leggings('#1c1a1c'), ...s.tieTop('#fbfaf7'), ...s.belt('#3b373b', silver, 9)],
    shoes: s.boot(black, true, -36),
    extras: [s.sunglasses(black)],
  },
  'outfit-96': {
    garment: [s.straps('#e3cfae'), ...s.bodice('#e3cfae').slice(0, 1), s.cowl('#e3cfae'), ...s.pencil(black, 162, 'sequin'), s.chain(gold)],
    shoes: s.platform(gold),
    extras: [s.bracelet(gold), s.rings(gold)],
  },
  'outfit-97': {
    garment: [{ d: 'M-33 52Q0 57 33 52Q38 72 31 90Q0 94 -31 90Q-38 72 -33 52Z', fill: '#1fa9a8' }, ...s.pencil('#fbfaf7', 164), s.fringe('#fbfaf7', 163, 5)],
    shoes: s.platform(silver),
    extras: [s.rings(gold), s.clutch(gold, white)],
  },
  'outfit-98': {
    garment: [...s.leggings('#c98f4e').map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), ...s.plunge('#c98f4e').map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), ...s.belt(black, gold, 11)],
    shoes: s.stiletto(black),
    extras: [s.rings(gold)],
  },
  'outfit-99': {
    garment: [...s.strapDress('#1c5bf0')],
    shoes: s.platform(silver),
    extras: [s.choker(silver), s.bracelet(silver)],
  },
  'outfit-100': {
    garment: [...s.shorts('#c8142b').slice(0, 1).map((shape) => ({ ...shape, texture: 'lace' as const })), { ...s.camisole('#c8142b') }, ...s.looseShirt('#fbfaf7'), s.buttons('#d8cfc4', 96, 118)],
    shoes: s.stiletto('#c8142b'),
    extras: [s.earrings(silver)],
  },
  'outfit-101': {
    garment: [...s.pencil('#141f4f', 172), ...s.plunge('#141f4f')],
    shoes: s.stiletto(silver),
    extras: [s.choker(silver), s.clutch(silver, white)],
  },
  'outfit-102': {
    garment: [...s.panelSkirt('#d0112b'), ...s.plunge('#d0112b'), ...s.belt(gold, white, 5)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-103': {
    garment: [...s.pencil('#d61f8d', 166), ...s.tube('#d61f8d'), s.feathers('#d61f8d', 54, 34), s.feathers('#d61f8d', 167, 38)],
    shoes: s.stiletto('#d61f8d'),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-104': {
    garment: [...s.panelSkirt('#1e9e78', 30), ...s.keyhole('#1e9e78', card)],
    shoes: s.stiletto(black),
    extras: [s.bracelet('#1e9e78'), s.earrings(gold)],
  },
  'outfit-105': {
    garment: [...s.pencil('#9a6a3a', 170), ...s.tube('#9a6a3a'), s.wideStraps('#9a6a3a'), s.bands('#e0bd8c')],
    shoes: s.platform('#9a6a3a'),
    extras: [s.rings(gold), s.bracelet(gold)],
  },
  'outfit-106': {
    garment: [...s.gown('#4a4449', '#1c1a1c').map((shape, i) => i === 0 ? { ...shape, texture: 'lace' as const, opacity: 0.6 } : shape), ...s.briefs(black), { ...s.bodice('#4a4449')[0]!, texture: 'lace', opacity: 0.6 }, ...s.bikiniTop(black).slice(1)],
    shoes: s.stiletto(black),
    extras: [s.gloves(black), s.earrings(silver)],
  },
  'outfit-107': {
    garment: [...s.pencil('#c98f7c', 168), s.straps(silver), ...s.bodice('#c98f7c'), s.sparkle(white)],
    shoes: s.platform('#e9b8b0'),
    extras: [s.necklace(silver), s.bracelet(silver)],
  },
  'outfit-108': {
    garment: [...s.stockings(black, 'fishnet'), ...s.flared('#7b3fa8', 162), ...s.bodice('#7b3fa8'), s.openFront(card), s.buckles(black)],
    shoes: s.boot(black, false, -40),
    extras: [s.choker(black), s.bracelet(silver)],
  },
  'outfit-109': {
    garment: [...s.pencil('#f2cf3a', 164, 'lace'), s.fringe('#f2cf3a', 162, 20), ...s.halterTop('#f2cf3a').slice(0, 1), ...s.bodice('#f2cf3a', 'lace').slice(0, 1)],
    shoes: s.wedge('#b07c4b', beige),
    extras: [s.bracelet('#b07c4b'), s.bracelet('#4b2e22')],
  },
  'outfit-110': {
    garment: [...s.gown('#e3cfae', '#c9ad80').map((shape, i) => i === 0 ? { ...shape, opacity: 0.7 } : shape), ...s.plunge('#e3cfae'), s.sparkle(gold), s.chain(gold)],
    shoes: s.strappy(gold),
    extras: [s.earrings(silver), s.necklace(gold)],
  },
  'outfit-111': {
    garment: [...s.stockings(black), ...s.pencil('#1c1a1c', 170), ...s.waistcoat('#1c1a1c'), s.buttons(silver, 92, 114)],
    shoes: s.stiletto(black),
    extras: [s.neckBow(white), s.bracelet(silver)],
  },
  'outfit-112': {
    garment: [...s.tieTop('#c2ae84'), ...s.shorts('#5e6440'), ...s.belt('#b07c4b', gold, 6)],
    shoes: s.boot('#4b2e22', true, -26),
    extras: [s.cap('#5e6440', gold), s.necklace(gold)],
  },
  'outfit-113': {
    garment: [...s.leggings(black), ...s.waistcoat('#c8142b'), s.buttons(gold, 92, 114)],
    shoes: s.stiletto(black),
    extras: [s.choker(black), s.bracelet(gold)],
  },
  'outfit-114': {
    garment: [...s.halterTop('#fbfaf7'), ...s.trousers('#1f2b49'), ...s.belt('#1f2b49', '#1f2b49', 13), ...s.hipKnot('#1f2b49')],
    shoes: s.boot(black, true, -20),
    extras: [s.neckBow('#c8142b'), s.bracelet(silver)],
  },
  'outfit-115': {
    garment: [...s.swimsuit('#c8142b', '#c8142b').slice(0, 1), ...s.sportsJacket('#fbfaf7').slice(0, 2)],
    shoes: s.sandal(white),
    extras: [s.sunglasses(black), s.necklace(silver)],
  },
  'outfit-116': {
    garment: [s.sweetheartSleeves('#8fd9bd'), ...s.flared('#8fd9bd', 168), ...s.bodice('#8fd9bd'), s.sweetheartTrim(white, 3), ...s.apron(white), s.nameplate(gold)],
    shoes: s.platform(white),
    extras: [s.bow(white), s.earrings(gold)],
  },
  'outfit-117': {
    garment: [...s.blazer('#1c1a1c', 174), s.buttons(gold, 128, 152, -9), s.buttons(gold, 128, 152, 9), ...s.belt('#3b373b', gold, 9)],
    shoes: s.boot(black, false, -58),
    extras: [s.cap('#1c1a1c', '#c5a052'), s.gloves('#1c1a1c')],
  },
  'outfit-118': {
    garment: [s.longSleeves('#2347b5'), ...s.flared('#2347b5', 160), ...s.plunge('#2347b5'), s.sparkle(white)],
    shoes: s.boot(white, true, -20),
    extras: [s.gloves(white), s.earrings(silver)],
  },
  'outfit-119': {
    garment: [...s.trousers('#1c1a1c'), ...s.cropTop('#1c1a1c'), s.harness('#77757b'), s.zip(silver, 54, 90), ...s.belt('#3b373b', silver, 9)],
    shoes: s.boot(black, true, -26),
    extras: [s.sunglasses(black)],
  },
  'outfit-120': {
    garment: [...s.pencil('#fbfaf7', 168), ...s.uniform('#fbfaf7'), s.collar('#1f2b49'), s.bands('#1f2b49')],
    shoes: s.sandal('#b07c4b'),
    extras: [s.rings(gold), s.neckBow('#1f2b49')],
  },
  'outfit-121': {
    garment: [...s.stockings(black, 'fishnet'), ...s.halterTop('#5b2a86'), ...s.shorts('#5b2a86'), s.zip(silver, 62, 86)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(silver)],
  },
  'outfit-122': {
    garment: [...s.halterTop('#f2705f').slice(0, 1).map((shape) => ({ ...shape, texture: 'lace' as const })), ...s.pencil('#f2705f', 164, 'lace'), s.fringe('#f2705f', 163, 8), s.chain(gold)],
    shoes: s.wedge('#b07c4b', beige),
    extras: [s.necklace(gold), s.bracelet('#b07c4b')],
  },
  'outfit-123': {
    garment: [...s.tieTop('#1c1a1c').slice(0, 2), ...s.pencil('#fbfaf7', 166), s.hipStripes('#1c1a1c'), s.chain(silver)],
    shoes: s.strappy(black),
    extras: [s.rings(silver)],
  },
  'outfit-124': {
    garment: [...s.halterTop('#a4d92b').slice(0, 1), s.cowl('#a4d92b'), ...s.pencil('#fbfaf7', 164)],
    shoes: s.platform(silver),
    extras: [s.rings(silver), s.clutch(white, silver)],
  },
  'outfit-125': {
    garment: [...s.shorts('#fbfaf7'), ...s.bodice('#d98c97'), s.lacing('#fbfaf7')],
    shoes: s.boot('#b07c4b', false, -40),
    extras: [s.choker(black), s.bracelet(silver)],
  },
  'outfit-126': {
    garment: [...s.stockings(black, 'band'), ...s.bikiniTop(black).slice(1), ...s.blouse('#77757b', 80).map((shape) => ({ ...shape, opacity: 0.5 })), ...s.pencil(black, 168), s.slash(168)],
    shoes: s.stiletto(black),
    extras: [s.necklace(silver)],
  },
  'outfit-127': {
    garment: [...s.halterTop('#d61f8d'), s.harness(silver), ...s.shorts('#d61f8d'), s.fringe('#d61f8d', 156, 22)],
    shoes: s.boot('#bfc1c5', true, -36),
    extras: [s.bracelet(silver), s.rings(silver)],
  },
  'outfit-128': {
    garment: [...s.leggings('#b4643a'), s.legLacing(black), ...s.plunge('#b4643a'), ...s.belt(black, gold, 11)],
    shoes: s.stiletto(black),
    extras: [s.rings('#b4643a'), s.clutch(black, '#b4643a')],
  },
  'outfit-129': {
    garment: [...s.halterTop('#a9182b'), ...s.shorts('#a9182b').slice(0, 1), s.fishnetDress('#a9182b')],
    shoes: s.boot(black, false, -18),
    extras: [s.choker(black), s.rings('#a9182b')],
  },
  'outfit-130': {
    garment: [...s.pencil('#fbfaf7', 166), ...s.plunge('#fbfaf7'), s.zip(silver, 100, 113), ...s.belt(white, silver, 8)],
    shoes: s.boot(white, false, -58),
    extras: [s.sunglasses(black), s.rings(silver)],
  },
  'outfit-131': {
    garment: [...s.pencil('#5e2750', 170), ...s.tube('#5e2750'), s.wideStraps('#5e2750')],
    shoes: s.stiletto(black),
    extras: [s.choker(gold), s.clutch(gold, white)],
  },
  'outfit-132': {
    garment: [...s.panelSkirt('#1fa9a8', 26), ...s.halterTop('#1fa9a8').slice(0, 1), ...s.bodice('#1fa9a8').slice(0, 1), s.cowl('#1fa9a8')],
    shoes: s.strappy(silver),
    extras: [s.bracelet(silver), s.earrings(silver)],
  },
  'outfit-133': {
    garment: [...s.pencil('#c98f4e', 176, 'leopard'), s.slash(176), ...s.plunge('#c98f4e').map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), ...s.belt(black, black, 8)],
    shoes: s.platform(black),
    extras: [s.rings(gold), s.bracelet(gold)],
  },
  'outfit-134': {
    garment: [...s.asymmetric('#0f6b4f'), ...s.oneShoulder('#0f6b4f'), s.cutouts(card), s.sparkle(gold)],
    shoes: s.platform(gold),
    extras: [s.bracelet(gold), s.earrings('#0f6b4f')],
  },
  'outfit-135': {
    garment: [...s.stockings(black, 'band'), ...s.ruffles('#6b1b30', black), ...s.bodice('#6b1b30'), s.sidePanels(black, 'lace'), s.sweetheartTrim(black), s.lacing(black)],
    shoes: s.stiletto(black),
    extras: [s.gloves(black), s.choker(black)],
  },
  'outfit-136': {
    garment: [...s.pencil('#ec6b25', 168), ...s.keyhole('#ec6b25', card), s.bands('#ffd0a8')],
    shoes: s.platform('#d9b598'),
    extras: [s.rings(gold), s.bracelet(gold)],
  },
  'outfit-137': {
    garment: [...s.gown('#17379b', '#0c1f57'), s.straps('#17379b'), ...s.bodice('#17379b'), s.sweetheartTrim(silver)],
    shoes: s.stiletto(silver),
    extras: [s.necklace('#17379b'), s.clutch(silver, white)],
  },
  'outfit-138': {
    garment: [...s.pencil('#4b2e22', 168), s.ruching('#4b2e22'), ...s.bodice('#4b2e22'), s.openFront(card), s.lacing('#b07c4b')],
    shoes: s.stiletto('#f2e8d5'),
    extras: [s.choker('#f2e8d5'), s.earrings(pearl)],
  },
  'outfit-139': {
    garment: [...s.flared('#f2cf3a', 166), ...s.plunge('#f2cf3a'), ...s.belt(black, gold, 7)],
    shoes: s.strappy(black),
    extras: [s.rings(gold), s.clutch(black, gold)],
  },
  'outfit-140': {
    garment: [...s.gown('#fbfaf7', '#d9b598').map((shape, i) => i === 0 ? { ...shape, texture: 'lace' as const } : shape), ...s.plunge('#fbfaf7').map((shape) => ({ ...shape, texture: shape.fill ? 'lace' as const : undefined }))],
    shoes: s.stiletto(white),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-141': {
    garment: [...s.bikiniTop('#c8142b'), s.ring(gold, 79), ...s.briefs('#c8142b')],
    shoes: s.sandal(gold),
    extras: [s.sunglasses(black), s.rings(gold)],
  },
  'outfit-142': {
    garment: [...s.swimsuit('#1c1a1c', '#1c1a1c').slice(0, 1), s.lacing(silver)],
    shoes: s.wedge(black, '#4a4449'),
    extras: [s.necklace(silver), s.bracelet(silver)],
  },
  'outfit-143': {
    garment: [...s.halterTop('#0f6b4f'), ...s.sarong('#0f6b4f')],
    shoes: s.sandal(gold),
    extras: [s.bracelet(gold), s.necklace(gold)],
  },
  'outfit-144': {
    garment: [s.bandeau('#f0569b'), ...s.briefs('#f0569b'), s.sideBows('#f0569b')],
    shoes: s.wedge(white, beige),
    extras: [s.sunglasses('#f0569b'), s.bracelet(white)],
  },
  'outfit-145': {
    garment: [...s.swimsuit('#c98f4e', gold).map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), s.cutouts(card), ...s.robe(black).map((shape) => ({ ...shape, opacity: 0.6 }))],
    shoes: s.strappy(black),
    extras: [s.rings(gold), s.bracelet(gold)],
  },
  'outfit-146': {
    garment: [...s.bikiniTop('#fbfaf7').map((shape) => ({ ...shape, texture: shape.fill ? 'lace' as const : undefined })), ...s.briefs('#fbfaf7'), ...s.meshRobe('#fbfaf7')],
    shoes: s.sandal('#d8cfc4'),
    extras: [s.necklace(gold), s.earrings(pearl)],
  },
  'outfit-147': {
    garment: [...s.oneShoulder('#2347b5'), s.cutouts(card), ...s.sarong('#2347b5')],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-148': {
    garment: [...s.halterTop('#9a6a3a'), ...s.briefs('#9a6a3a'), s.chain(gold)],
    shoes: s.wedge('#b07c4b', beige),
    extras: [s.sunglasses(gold), s.rings(gold)],
  },
  'outfit-149': {
    garment: [...s.tieTop('#f2705f'), { ...s.shorts('#f2e8d5')[0]!, texture: 'lace' }, s.shorts('#f2e8d5')[1]!],
    shoes: s.sandal('#b07c4b'),
    extras: [s.necklace('#f2e8d5'), s.bracelet('#f2705f')],
  },
  'outfit-150': {
    garment: [...s.halterTop('#5b2a86'), s.harness(black), ...s.briefs('#5b2a86'), s.sideBows('#5b2a86'), ...s.robe(black).map((shape) => ({ ...shape, opacity: 0.6 }))],
    shoes: s.platform(black),
    extras: [s.choker(silver), s.bracelet(silver)],
  },
  'outfit-151': {
    garment: [...s.pencil(cream, 206), ...s.tube(cream), s.wideStraps(cream), s.seams(cream)],
    shoes: s.stiletto(black),
    extras: [s.glasses(black), s.bracelet(silver)],
  },
  'outfit-152': {
    garment: [...s.pencil('#a9c7e0', 192), ...s.blazer('#a9c7e0'), s.buttons(pearl, 104, 115)],
    shoes: s.stiletto(nude),
    extras: [s.earrings(pearl), s.handbag(cream, gold)],
  },
  'outfit-153': {
    garment: [...s.blouse('#1f4a38', 54), ...s.pencil('#4b2e22', 200), ...s.belt('#b07c4b', gold, 5)],
    shoes: s.maryJane('#4b2e22'),
    extras: [s.neckBow('#1f4a38'), s.glasses('#b07c4b')],
  },
  'outfit-154': {
    garment: [...s.pencil(black, 222), ...s.keyhole(black, card), ...s.robe('#c09a6b')],
    shoes: s.stiletto(black),
    extras: [s.earrings(gold), s.clutch(black, gold)],
  },
  'outfit-155': {
    garment: [...s.trousers(cobalt), { ...s.camisole(white), texture: undefined }, ...s.blazer(cobalt, 140), s.buttons(silver, 106, 115)],
    shoes: s.sneaker(white, '#d9d3cb'),
    extras: [s.watch(silver, white), s.necklace(silver)],
  },
  'outfit-156': {
    garment: [...s.trousers('#4a4b50'), s.pinstripes(white), ...s.waistcoat(burgundy), s.buttons(gold, 92, 114)],
    shoes: s.stiletto(black),
    extras: [s.watch(gold, white), s.clutch(black, gold)],
  },
  'outfit-157': {
    garment: [...s.slitSkirt('#a9482a'), ...s.plunge('#a9482a'), s.offShoulder('#a9482a'), ...s.belt('#a9482a', gold, 6)],
    shoes: s.strappy(cream),
    extras: [s.bracelet(gold), s.handbag('#b07c4b', gold)],
  },
  'outfit-158': {
    garment: [...s.pencil('#5e2750', 200), ...s.uniform('#5e2750'), s.collar('#5e2750'), s.piping(gold, 198), s.buttons(gold, 60, 104)],
    shoes: s.maryJane(black),
    extras: [s.watch(gold, white), s.glasses(gold)],
  },
  'outfit-159': {
    garment: [...s.blouse(black, 72), ...s.trousers('#f4ecdb'), ...s.belt(black, gold, 9)],
    shoes: s.stiletto(black),
    extras: [s.earrings(gold), s.sunglasses(black)],
  },
  'outfit-160': {
    garment: [...s.halterTop(cream), ...s.pencil('#b07c4b', 194), ...s.openJacket('#b07c4b', gold)],
    shoes: s.stiletto(cream),
    extras: [s.necklace(gold), s.handbag('#b07c4b', gold)],
  },
  'outfit-161': {
    garment: [...s.pencil('#5b6068', 200), ...s.oneShoulder('#5b6068'), ...s.belt(black, silver, 5)],
    shoes: s.stiletto(black),
    extras: [s.earrings(silver), s.handbag(black, silver)],
  },
  'outfit-162': {
    garment: [...s.blouse(blush, 54), ...s.flared('#4a4b50', 226), ...s.cardigan('#4a4b50'), ...s.belt(black, roseGold, 5)],
    shoes: s.boot('#4a4b50', false, -20),
    extras: [s.necklace(roseGold), s.watch(roseGold, white)],
  },
  'outfit-163': {
    garment: [...s.stockings(nude), ...s.blazer('#f4ecdb', 188), s.buttons(gold, 126, 160, -9), s.buttons(gold, 126, 160, 9), ...s.belt(navy, gold, 10)],
    shoes: s.stiletto(navy),
    extras: [s.earrings(gold), s.clutch(navy, gold)],
  },
  'outfit-164': {
    garment: [...s.stockings(black), ...s.pencil('#1f4a38', 190), ...s.uniform('#1f4a38'), s.collar('#1f4a38'), s.piping(gold, 188), s.buttons(gold, 60, 100), ...s.belt(black, gold, 8)],
    shoes: s.boot(black, false, -14),
    extras: [s.cap('#1f4a38', gold), s.watch(gold, white)],
  },
  'outfit-165': {
    garment: [...s.trousers(black), ...s.uniform('#5b6068'), s.collar('#5b6068'), s.epaulettes(silver), s.tie(black), s.nameplate(silver), ...s.belt(black, silver, 7)],
    shoes: s.boot(black, true, -14),
    extras: [s.watch(black, silver)],
  },
  'outfit-166': {
    garment: [...s.leggings(tangerine), s.sideStripes(white), ...s.uniform(tangerine), s.collar(tangerine), s.zip(silver, 54, 108), ...s.belt(black, silver, 8)],
    shoes: s.boot(black, true, -24),
    extras: [s.cap(tangerine, white), s.gloves(white)],
  },
  'outfit-167': {
    garment: [...s.stockings(black), ...s.blouse(white, 50), ...s.pencil(black, 192), s.hemTrim(gold, 192), ...s.waistcoat(burgundy), s.buttons(gold, 92, 114)],
    shoes: s.maryJane(black),
    extras: [s.neckBow(black), s.gloves(white)],
  },
  'outfit-168': {
    garment: [...s.flared('#9db09a', 200), ...s.uniform('#9db09a'), s.collar('#9db09a'), s.buttons(cream, 60, 100), ...s.apron(cream).map((shape) => ({ ...shape, texture: undefined }))],
    shoes: s.boot('#b07c4b', true, -16),
    extras: [s.bow('#9db09a'), s.watch('#b07c4b', white)],
  },
  'outfit-169': {
    garment: [...s.keyhole('#0e7c86', '#0e7c86'), ...s.pencil('#4a4b50', 198), ...s.robe(white)],
    shoes: s.maryJane(black),
    extras: [s.glasses('#4a4b50'), s.watch(black, white)],
  },
  'outfit-170': {
    garment: [...s.pencil('#f4ecdb', 256), s.straps('#f4ecdb'), ...s.bodice('#f4ecdb').slice(0, 1), s.cowl('#f4ecdb')],
    shoes: s.stiletto('#f4ecdb'),
    extras: [s.earrings(pearl), s.bracelet(pearl)],
  },
  'outfit-171': {
    garment: [...s.trousers('#b07c4b'), ...s.keyhole('#b07c4b', '#b07c4b'), ...s.robe('#c09a6b')],
    shoes: s.sneaker(cream, white),
    extras: [s.sunglasses('#4b2e22'), s.handbag('#b07c4b', gold)],
  },
  'outfit-172': {
    garment: [...s.slitSkirt(white), ...s.oneShoulder(white), ...s.belt(gold, white, 5)],
    shoes: s.strappy(gold),
    extras: [s.sunglasses(black), s.clutch(gold, white)],
  },
  'outfit-173': {
    garment: [...s.gown(black, '#4a4b50'), ...s.bodice(black), s.sweetheartTrim(silver, 1.5)],
    shoes: s.stiletto(silver),
    extras: [s.necklace(silver), s.bracelet(silver), s.earrings(silver)],
  },
  'outfit-174': {
    garment: [...s.flared(burgundy, 232), ...s.blouse(burgundy, 82), ...s.belt('#b07c4b', gold, 8)],
    shoes: s.boot('#b07c4b', false, -24),
    extras: [s.necklace(gold), s.bracelet(gold)],
  },
  'outfit-175': {
    garment: [...s.trousers(emerald), ...s.plunge(emerald), ...s.belt(gold, white, 8)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-176': {
    garment: [...s.pencil(blush, 206), ...s.openSkirt(blush, roseGold), ...s.bodice(blush), s.sweetheartTrim(roseGold)],
    shoes: s.stiletto(blush),
    extras: [s.earrings(roseGold), s.necklace(roseGold)],
  },
  'outfit-177': {
    garment: [...s.pencil(cobalt, 226), ...s.tube(cobalt), s.hipStripes('#141f4f'), s.sidePanels('#141f4f')],
    shoes: s.stiletto(silver),
    extras: [s.bracelet(silver), s.earrings(silver)],
  },
  'outfit-178': {
    garment: [...s.pencil(cream, 184), s.longSleeves(cream), ...s.keyhole(cream, cream), ...s.belt('#b07c4b', gold, 9)],
    shoes: s.boot('#b07c4b', false, -46),
    extras: [s.sunglasses('#4b2e22'), s.gloves(cream)],
  },
  'outfit-179': {
    garment: [...s.train('#b79be0'), ...s.pencil('#b79be0', 196), s.straps('#b79be0'), ...s.bodice('#b79be0').slice(0, 1), s.cowl('#b79be0')],
    shoes: s.strappy(silver),
    extras: [s.necklace(silver), s.earrings(silver)],
  },
  'outfit-180': {
    garment: [...s.flared(navy, 204), ...s.tube(navy), s.wideStraps(navy), s.buttons(gold, 72, 104), ...s.belt(cream, gold, 6)],
    shoes: s.stiletto(cream),
    extras: [s.handbag('#b07c4b', gold), s.sunglasses('#4b2e22')],
  },
  'outfit-181': {
    garment: [...s.trousers(black), s.camisole(black), ...s.blazer('#0e7c86'), s.buttons(gold, 106, 112)],
    shoes: s.stiletto(black),
    extras: [s.watch(gold, white), s.earrings(gold)],
  },
  'outfit-182': {
    garment: [...s.pencil(black, 228), ...s.tube(black), s.offShoulder(black)],
    shoes: s.stiletto(black),
    extras: [s.sunglasses(black), s.necklace(pearl)],
  },
  'outfit-183': {
    garment: [...s.pencil(champagne, 252, 'sequin'), s.straps(champagne), ...s.bodice(champagne, 'sequin')],
    shoes: s.stiletto(gold),
    extras: [s.earrings(gold), s.clutch(champagne, gold)],
  },
  'outfit-184': {
    garment: [...s.panelSkirt('#d6a12c', 32), ...s.keyhole('#d6a12c', card), ...s.belt(burgundy, gold, 8)],
    shoes: s.sandal(gold),
    extras: [s.bracelet(gold), s.earrings(burgundy)],
  },
  'outfit-185': {
    garment: [...s.oneShoulder(navy), ...s.trousers(white), s.chain(gold)],
    shoes: s.sandal('#b07c4b'),
    extras: [s.sunglasses(black), s.bracelet(gold)],
  },
  'outfit-186': {
    garment: [s.sweetheartSleeves('#9db09a', true), ...s.flared('#9db09a', 234), ...s.bodice('#9db09a'), ...s.belt(cream, '#b07c4b', 8)],
    shoes: s.wedge('#b07c4b', beige),
    extras: [s.bow(cream), s.bracelet(pearl)],
  },
  'outfit-187': {
    garment: [...s.gown(emerald, '#08402f'), ...s.bodice(emerald), s.ruching(emerald)],
    shoes: s.stiletto(gold),
    extras: [s.earrings(emerald), s.clutch(gold, white)],
  },
  'outfit-188': {
    garment: [...s.asymmetric('#4b2e22', 2), ...s.oneShoulder('#4b2e22')],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.rings(gold)],
  },
  'outfit-189': {
    garment: [...s.gown('#a9c7e0', '#7f9fb8'), s.longSleeves('#a9c7e0'), ...s.keyhole('#a9c7e0', '#a9c7e0'), ...s.belt(silver, white, 7)],
    shoes: s.stiletto(silver),
    extras: [s.headpiece(silver), s.earrings(silver)],
  },
  'outfit-190': {
    garment: [...s.pencil('#4a4b50', 198), ...s.blouse('#4a4b50', 76), ...s.belt(black, silver, 10)],
    shoes: s.boot(black, false, -14),
    extras: [s.watch(silver, black), s.clutch(black, silver)],
  },
  'outfit-191': {
    garment: [...s.panelSkirt('#c81d86', 28), ...s.plunge('#c81d86'), ...s.belt(gold, white, 5)],
    shoes: s.strappy(gold),
    extras: [s.necklace(gold), s.bracelet(gold)],
  },
  'outfit-192': {
    garment: [...s.pencil('#b07c4b', 188), ...s.uniform('#b07c4b'), s.collar('#b07c4b'), s.zip(gold, 56, 108), ...s.belt('#4b2e22', gold, 7)],
    shoes: s.boot('#4b2e22', false, -36),
    extras: [s.gloves('#4b2e22'), s.sunglasses(tangerine)],
  },
  'outfit-193': {
    garment: [...s.pencil('#141f4f', 214), s.straps('#141f4f'), ...s.bodice('#141f4f'), s.sidePanels('#5b6068', 'lace')],
    shoes: s.strappy(silver),
    extras: [s.gloves(silver), s.earrings('#17379b')],
  },
  'outfit-194': {
    garment: [...s.pencil('#bfc1c5', 254), ...s.bodice('#bfc1c5').slice(0, 1), s.offShoulder('#bfc1c5'), s.cowl('#bfc1c5'), ...s.belt(silver, white, 5)],
    shoes: s.sandal(silver),
    extras: [s.bracelet(silver), s.headpiece(silver)],
  },
  'outfit-195': {
    garment: [...s.pencil('#f4ecdb', 206), ...s.openSkirt('#f4ecdb', gold), ...s.bodice(gold), s.sweetheartTrim('#f4ecdb'), s.lacing('#f4ecdb')],
    shoes: s.stiletto('#f4ecdb'),
    extras: [s.choker(black), s.earrings(pearl)],
  },
  'outfit-196': {
    garment: [...s.pencil('#17379b', 250, 'sequin'), s.straps('#17379b'), ...s.bodice('#17379b', 'sequin')],
    shoes: s.stiletto(silver),
    extras: [s.gloves(black), s.earrings(silver)],
  },
  'outfit-197': {
    garment: [...s.asymmetric(tangerine, 2), s.fringe(tangerine, 140, 58), ...s.plunge(tangerine)],
    shoes: s.strappy(gold),
    extras: [s.bracelet(gold), s.earrings(gold)],
  },
  'outfit-198': {
    garment: [...s.gown(violet, '#2a1140'), ...s.bodice(violet), s.sidePanels(black, 'lace'), s.offShoulder(black), s.sweetheartTrim(black)],
    shoes: s.strappy(black),
    extras: [s.headpiece(black), s.rings(silver)],
  },
  'outfit-199': {
    garment: [...s.stockings(black), ...s.blazer(black, 186), s.buttons(silver, 120, 142, 8), ...s.belt(black, silver, 8)],
    shoes: s.stiletto(black),
    extras: [s.watch(silver, white), s.earrings(silver)],
  },
  'outfit-200': {
    garment: [...s.ruffles(blush, pink), ...s.bodice(blush), s.sweetheartTrim(pink)],
    shoes: s.strappy(pink),
    extras: [s.bow(pink), s.necklace(gold)],
  },
  'outfit-201': {
    garment: [...s.gown('#141f4f', black), ...s.keyhole('#141f4f', card)],
    shoes: s.stiletto(black),
    extras: [s.bracelet(silver), s.earrings(silver)],
  },
  'outfit-202': {
    garment: [...s.ruffles(scarlet, black), ...s.bodice(scarlet), s.offShoulder(scarlet), s.sweetheartTrim(black)],
    shoes: s.maryJane(black),
    extras: [s.bow(scarlet), s.earrings(gold)],
  },
  'outfit-203': {
    garment: [...s.pencil(black, 218), ...s.tube(black), ...s.openJacket('#5e2750', silver), s.chain(silver)],
    shoes: s.boot(black, false, -14),
    extras: [s.glasses(black), s.rings(silver)],
  },
  'outfit-204': {
    garment: [...s.flared('#bfc1c5', 178), ...s.halterTop('#bfc1c5').slice(0, 1), ...s.bodice('#bfc1c5').slice(0, 1), s.cowl('#bfc1c5')],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-205': {
    garment: [...s.gown('#1f4a38', '#0f2a1f'), ...s.blouse('#1f4a38', 66), ...s.belt(gold, white, 6)],
    shoes: s.stiletto(gold),
    extras: [s.clutch(gold, white), s.earrings(gold)],
  },
  'outfit-206': {
    garment: [...s.blouse(white, 50), ...s.flared(black, 200), ...s.waistcoat(black), s.buttons(silver, 92, 114)],
    shoes: s.boot(black, false, -16),
    extras: [s.neckBow(violet), s.gloves(white)],
  },
  'outfit-207': {
    garment: [...s.gown('#b4643a', '#4b2e22'), s.straps('#b4643a'), ...s.bodice('#b4643a').slice(0, 1), s.cowl('#b4643a')],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.clutch('#b4643a', gold)],
  },
  'outfit-208': {
    garment: [...s.trousers(black), ...s.waistcoat(black), ...s.openJacket(champagne, gold), s.buttons(gold, 96, 112)],
    shoes: s.stiletto(black),
    extras: [s.watch(gold, white), s.earrings(gold)],
  },
  'outfit-209': {
    garment: [...s.pencil(black, 166), ...s.tube(black), s.straps(gold), s.hipStripes(gold), s.fringe(black, 156, 34)],
    shoes: s.maryJane(black),
    extras: [s.headpiece(gold), s.necklace(gold)],
  },
  'outfit-210': {
    garment: [...s.gown(burgundy, '#2e0812'), ...s.oneShoulder(burgundy)],
    shoes: s.strappy(gold),
    extras: [s.earrings(cherry), s.bracelet(gold)],
  },
  'outfit-211': {
    garment: [...s.pencil(white, 252), ...s.tube(white), s.wideStraps(white), s.cutouts(card), ...s.belt(silver, white, 5)],
    shoes: s.stiletto(silver),
    extras: [s.bracelet(silver), s.earrings(silver)],
  },
  'outfit-212': {
    garment: [...s.pencil('#0e7c86', 204), ...s.openSkirt('#0e7c86', gold), ...s.bodice('#0e7c86'), s.sweetheartTrim(gold)],
    shoes: s.stiletto(gold),
    extras: [s.headpiece(gold), s.earrings('#0e7c86')],
  },
  'outfit-213': {
    garment: [s.sweetheartSleeves('#b79be0', true), ...s.flared('#b79be0', 230), ...s.bodice('#b79be0'), ...s.belt(silver, white, 5)],
    shoes: s.strappy(silver),
    extras: [s.necklace(silver), s.headpiece(silver)],
  },
  'outfit-214': {
    garment: [...s.pencil(white, 190), ...s.tube(white), s.feathers(white, 56, 33), s.feathers(white, 190, 36)],
    shoes: s.stiletto(white),
    extras: [s.earrings(pearl), s.gloves(white)],
  },
  'outfit-215': {
    garment: [...s.asymmetric(black, 3), ...s.oneShoulder('#c8142b'), ...s.belt(black, '#c8142b', 7)],
    shoes: s.strappy('#c8142b'),
    extras: [s.bow('#c8142b'), s.earrings(black)],
  },
  'outfit-216': {
    garment: [...s.trousers('#d6a12c'), ...s.plunge('#d6a12c'), ...s.belt('#9a6a3a', gold, 8)],
    shoes: s.strappy('#9a6a3a'),
    extras: [s.earrings(gold), s.bracelet('#9a6a3a')],
  },
  'outfit-217': {
    garment: [...s.pencil('#4a4b50', 226), ...s.uniform('#4a4b50'), ...s.scarf(black), ...s.belt(black, silver, 6)],
    shoes: s.stiletto(black),
    extras: [s.gloves(black), s.clutch(silver, black)],
  },
  'outfit-218': {
    garment: [...s.flared(black, 176), ...s.tube(black), s.straps(black), s.sparkle(gold), ...s.belt(scarlet, gold, 9)],
    shoes: s.platform(scarlet),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-219': {
    garment: [...s.flared(cherry, 176, 'plaid'), ...s.bodice(black), s.lacing(silver), ...s.belt(black, silver, 9)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-220': {
    garment: [...s.leggings(black), s.sideStripes(cobalt), ...s.keyhole(black, black), s.zip(silver, 30, 108), ...s.openJacket('#5b6068', cobalt)],
    shoes: s.boot(black, true, -30),
    extras: [s.sunglasses(silver), s.gloves(black)],
  },
  'outfit-221': {
    garment: [...s.leggings(black), ...s.halterTop(white), ...s.openJacket(black, silver), ...s.belt(black, silver, 8)],
    shoes: s.boot(black, true, -30),
    extras: [s.sunglasses(black), s.rings(silver)],
  },
  'outfit-222': {
    garment: [...s.blouse(cream, 54), ...s.flared('#a9482a', 204), ...s.waistcoat('#4b2e22'), s.buttons(gold, 92, 114), ...s.belt('#b07c4b', gold, 8)],
    shoes: s.boot('#4b2e22', true, -30),
    extras: [s.sunglasses(gold), s.gloves('#4b2e22')],
  },
  'outfit-223': {
    garment: [...s.cropTop('#a4d92b'), ...s.flared(black, 172), s.sideBows('#f0569b'), ...s.socks('#f0569b')],
    shoes: s.sneaker('#f0569b', white),
    extras: [s.cap(black, '#f0569b'), s.bracelet('#f0569b')],
  },
  'outfit-224': {
    garment: [...s.pencil(burgundy, 206), ...s.openSkirt(black, burgundy), ...s.bodice(burgundy), s.lacing(black), s.sweetheartTrim(black)],
    shoes: s.boot(black, true, -24),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-225': {
    garment: [...s.leggings(violet), s.sideStripes(silver), ...s.plunge(violet), ...s.belt(black, silver, 11)],
    shoes: s.boot(silver, false, -36),
    extras: [s.earrings(silver), s.rings(silver)],
  },
  'outfit-226': {
    garment: [...s.leggings('#4b2e22'), ...s.blouse(cream, 64), ...s.waistcoat('#a9482a'), s.fringe('#a9482a', 122, 20), ...s.belt('#b07c4b', silver, 9)],
    shoes: s.boot('#b07c4b', false, -36),
    extras: [s.necklace(turquoise), s.rings(silver)],
  },
  'outfit-227': {
    garment: [...s.trousers('#5b6068'), s.trouserBands(tangerine), ...s.uniform('#5b6068'), s.collar('#5b6068'), s.zip(silver, 56, 108), ...s.belt(black, tangerine, 8)],
    shoes: s.boot(black, true, -14),
    extras: [s.gloves(black), s.glasses(silver)],
  },
  'outfit-228': {
    garment: [...s.flared('#8fd9bd', 174), ...s.tube('#8fd9bd'), s.wideStraps('#8fd9bd'), s.cutouts(card), ...s.belt(silver, white, 6)],
    shoes: s.boot(silver, true, -36),
    extras: [s.sunglasses(silver), s.choker(silver)],
  },
  'outfit-229': {
    garment: [...s.asymmetric(black, 14, 'lace'), ...s.asymmetric('#5e2750', 3), s.longSleeves(black), ...s.keyhole('#5e2750', '#5e2750'), ...s.belt(black, silver, 6)],
    shoes: s.boot(black, false, -24),
    extras: [s.necklace(silver), s.rings(silver)],
  },
  'outfit-230': {
    garment: [...s.leggings(emerald), ...s.blazer(violet), s.buttons(gold, 104, 115)],
    shoes: s.stiletto(violet),
    extras: [s.gloves(emerald), s.watch(gold, white)],
  },
  'outfit-231': {
    garment: [...s.pencil(white, 176), ...s.keyhole(white, white), s.sidePanels(black), s.hemTrim(black, 176)],
    shoes: s.boot(white, false, -36),
    extras: [s.sunglasses(black), s.earrings(white)],
  },
  'outfit-232': {
    garment: [...s.flared(cherry, 204), s.straps(cherry), ...s.bodice(cherry), s.sweetheartTrim(white, 3), ...s.belt(black, silver, 9)],
    shoes: s.maryJane(black),
    extras: [s.bow(cherry), s.sunglasses(black)],
  },
  'outfit-233': {
    garment: [...s.pencil(black, 188), s.straps(black), ...s.bodice(black), s.sweetheartTrim('#5b6068'), ...s.cardigan(cherry).map((shape) => ({ ...shape, texture: shape.fill ? 'plaid' as const : undefined }))],
    shoes: s.boot(black, true, -24),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-234': {
    garment: [...s.leggings(black), s.legLacing('#c8142b'), ...s.blouse(black, 70), ...s.belt('#c8142b', black, 14)],
    shoes: s.boot(black, true, -14),
    extras: [s.gloves(black), s.earrings(silver)],
  },
  'outfit-235': {
    garment: [...s.leggings(black), ...s.halterTop(white), s.suspenders('#c8142b'), ...s.belt(black, silver, 7), s.chain(silver)],
    shoes: s.boot(black, true, -24),
    extras: [s.rings(silver), s.watch(black, silver)],
  },
  'outfit-236': {
    garment: [...s.leggings('#bfc1c5'), ...s.keyhole('#bfc1c5', '#bfc1c5'), s.sidePanels('#5b6068'), s.ring(silver, 68), s.seams('#bfc1c5')],
    shoes: s.boot(silver, false, -24),
    extras: [s.choker(silver), s.sunglasses(silver)],
  },
  'outfit-237': {
    garment: [...s.asymmetric(burgundy, 12), ...s.blouse(cream, 68), ...s.waistcoat(black), s.buttons(gold, 92, 114), ...s.belt('#4b2e22', gold, 10)],
    shoes: s.boot(black, false, -46),
    extras: [s.earrings(gold), s.rings(gold)],
  },
  'outfit-238': {
    garment: [...s.flared('#b79be0', 184), s.straps(black), ...s.bodice('#b79be0'), s.sidePanels(black, 'lace'), s.sweetheartTrim(black), ...s.belt(black, silver, 6)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(black), s.bow('#b79be0')],
  },
  'outfit-239': {
    garment: [...s.trousers(black), s.trouserBands('#f0569b'), ...s.cropTop(black), ...s.sportsJacket('#f0569b')],
    shoes: s.sneaker(black, '#f0569b'),
    extras: [s.sunglasses('#f0569b'), s.necklace(silver)],
  },
  'outfit-240': {
    garment: [...s.pencil('#5e6440', 190), ...s.keyhole('#5e6440', '#5e6440'), s.ring(gold, 58), s.sideLacing(gold)],
    shoes: s.strappy(gold),
    extras: [s.bracelet(gold), s.earrings(gold)],
  },
  'outfit-241': {
    garment: [...s.trousers('#b5a47c'), ...s.keyhole('#4a4b50', '#4a4b50'), ...s.waistcoat('#b5a47c'), s.harness(black), ...s.belt(black, silver, 9)],
    shoes: s.boot(black, true, -30),
    extras: [s.sunglasses('#b07c4b'), s.gloves(black)],
  },
  'outfit-242': {
    garment: [...s.leggings(black), s.camisole(black), ...s.blazer('#bfc1c5').map((shape) => ({ ...shape, texture: shape.fill ? 'sequin' as const : undefined }))],
    shoes: s.boot(black, false, -14),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-243': {
    garment: [...s.pencil('#1f4a38', 192), ...s.uniform('#1f4a38'), s.collar('#1f4a38'), s.buttons('#a4d92b', 60, 100), ...s.apron(black).map((shape) => ({ ...shape, texture: undefined })), s.sideLacing('#a4d92b')],
    shoes: s.boot(black, true, -24),
    extras: [s.gloves('#a4d92b'), s.glasses(black)],
  },
  'outfit-244': {
    garment: [...s.flared(black, 222), ...s.waistcoat('#0e7c86'), s.buttons('#b4643a', 92, 114), ...s.belt(black, '#b4643a', 10)],
    shoes: s.boot(black, true, -24),
    extras: [s.rings('#b4643a'), s.choker(black)],
  },
  'outfit-245': {
    garment: [...s.halterTop('#a9c7e0'), ...s.shorts(black), s.sideStripes(white, 156)],
    shoes: s.sneaker(white, cobalt),
    extras: [s.watch(black, white), s.sunglasses(black)],
  },
  'outfit-246': {
    garment: [...s.leggings('#5b6068'), ...s.halterTop('#a9482a'), ...s.belt(black, silver, 10)],
    shoes: s.sneaker('#5b6068', black),
    extras: [s.gloves('#5b6068'), s.bracelet('#a9482a')],
  },
  'outfit-247': {
    garment: [...s.flared(violet, 160), s.longSleeves(violet), ...s.keyhole(violet, card), s.sparkle(silver)],
    shoes: s.boot(white, false, -14),
    extras: [s.earrings(silver), s.bow(silver)],
  },
  'outfit-248': {
    garment: [...s.leggings(cream), ...s.blazer(navy, 138), s.buttons(gold, 100, 114), ...s.scarf(white)],
    shoes: s.boot(black, false, -46),
    extras: [s.cap(black, gold), s.gloves(black)],
  },
  'outfit-249': {
    garment: [...s.tube(tangerine), s.wideStraps(tangerine), ...s.shorts(tangerine), s.sideStripes(white, 156), { d: 'M-9 84H9V97H-9Z', fill: white, frontOnly: true }],
    shoes: s.sneaker(tangerine, white),
    extras: [s.bracelet(white), s.watch(black, black)],
  },
  'outfit-250': {
    garment: [...s.stockings(blush), ...s.flared(blush, 176), s.straps(blush), ...s.bodice(blush), ...s.belt(blush, white, 5)],
    shoes: s.sandal(blush),
    extras: [s.bow(blush), s.earrings(pearl)],
  },
  'outfit-251': {
    garment: [...s.leggings(white), s.longSleeves(white), ...s.keyhole(white, white), s.zip(silver, 30, 108), ...s.belt('#bfc1c5', silver, 6)],
    shoes: s.sneaker(white, black),
    extras: [s.gloves(white), s.watch(silver, white)],
  },
  'outfit-252': {
    garment: [...s.trousers(white), ...s.keyhole(black, black), ...s.sportsJacket(turquoise), ...s.belt(black, turquoise, 7)],
    shoes: s.boot(black, true, -14),
    extras: [s.sunglasses(tangerine), s.gloves(turquoise)],
  },
  'outfit-253': {
    garment: [...s.shorts(navy), ...s.tube(navy), s.wideStraps(navy), s.sidePanels(white)],
    shoes: s.sneaker(white, navy),
    extras: [s.cap(navy, white), s.watch(navy, white)],
  },
  'outfit-254': {
    garment: [...s.trousers(white), ...s.blouse(white, 66), ...s.belt(black, black, 8), ...s.hipKnot(black)],
    shoes: s.sandal(black),
    extras: [s.gloves(white)],
  },
  'outfit-255': {
    garment: [...s.uniform('#8fd9bd'), s.collar(white), s.buttons(white, 62, 80), ...s.flared(white, 172), ...s.belt('#b07c4b', gold, 5)],
    shoes: s.sneaker(white, '#8fd9bd'),
    extras: [s.cap(white, '#8fd9bd'), s.gloves(white)],
  },
  'outfit-256': {
    garment: [...s.leggings(black), s.hipStripes('#f2705f'), ...s.cropTop('#f2705f')],
    shoes: s.sneaker(black, '#f2705f'),
    extras: [s.bracelet('#f2705f'), s.watch(black, white)],
  },
  'outfit-257': {
    garment: [...s.leggings('#c8142b'), s.longSleeves('#c8142b'), ...s.keyhole('#c8142b', '#c8142b'), s.sparkle(gold)],
    shoes: s.sandal(gold),
    extras: [s.bow(gold), s.earrings(gold)],
  },
  'outfit-258': {
    garment: [...s.shorts(emerald), s.sideStripes(white, 156), ...s.uniform(lemon), s.collar(emerald), { d: 'M-9 84H9V97H-9Z', fill: emerald, frontOnly: true }],
    shoes: s.sneaker(white, emerald),
    extras: [s.bracelet(white), s.bow(emerald)],
  },
  'outfit-259': {
    garment: [...s.tube('#5e6440'), s.wideStraps('#5e6440'), ...s.shorts('#b07c4b'), ...s.belt('#4b2e22', silver, 8), ...s.socks(cream)],
    shoes: s.boot('#4b2e22', true, -10),
    extras: [s.watch('#5e6440', white), s.sunglasses(tangerine)],
  },
  'outfit-260': {
    garment: [...s.trousers('#5c7fa6'), s.sideStripes(white), ...s.tieTop(black)],
    shoes: s.sneaker(black, white),
    extras: [s.cap(black, white), s.bracelet(tangerine)],
  },
  'outfit-261': {
    garment: [...s.leggings('#9db09a'), ...s.cropTop('#9db09a'), ...s.cardigan(cream)],
    shoes: s.sneaker(cream, white),
    extras: [s.necklace(gold), s.bow(cream)],
  },
  'outfit-262': {
    garment: [...s.leggings('#4b2e22'), s.longSleeves('#1f4a38'), ...s.keyhole('#1f4a38', '#1f4a38'), s.harness('#b07c4b'), ...s.belt('#b07c4b', gold, 8)],
    shoes: s.boot('#4b2e22', false, -30),
    extras: [s.gloves('#b07c4b'), s.earrings(gold)],
  },
  'outfit-263': {
    garment: [...s.flared(cobalt, 168), ...s.keyhole(cobalt, cobalt), ...s.belt(white, gold, 8), { d: 'M-9 84H9V97H-9Z', fill: white, frontOnly: true }],
    shoes: s.sneaker(white, cobalt),
    extras: [s.bow(white), s.bracelet(gold)],
  },
  'outfit-264': {
    garment: [...s.tube(lemon), s.wideStraps(lemon), ...s.sarong(white)],
    shoes: s.sandal(gold),
    extras: [s.sunglasses('#b07c4b'), s.earrings(gold)],
  },
  'outfit-265': {
    garment: [...s.bodice(cherry), s.straps(cherry), s.sweetheartTrim(white), ...s.flared(white, 158)],
    shoes: s.wedge(white, beige),
    extras: [s.sunglasses(black), s.bow(cherry)],
  },
  'outfit-266': {
    garment: [...s.shorts(cream), ...s.tieTop('#b5a47c'), ...s.belt('#b07c4b', gold, 6)],
    shoes: s.sandal('#b07c4b'),
    extras: [s.sunglasses('#4b2e22'), s.bracelet('#b07c4b')],
  },
  'outfit-267': {
    garment: [...s.tube(tangerine), s.offShoulder(tangerine), ...s.sarong(tangerine)],
    shoes: s.sandal(gold),
    extras: [s.necklace(white), s.bracelet(gold)],
  },
  'outfit-268': {
    garment: [...s.pencil(white, 178), ...s.openSkirt(white, '#d8cfc4'), s.straps(white), ...s.bodice(white), s.sidePanels(white, 'lace')],
    shoes: s.sandal(white),
    extras: [s.necklace(gold), s.bow(white)],
  },
  'outfit-269': {
    garment: [...s.leggings(black), s.sideStripes(lemon), s.longSleeves(black), ...s.keyhole(black, black), s.zip(silver, 30, 108)],
    shoes: s.sandal(black),
    extras: [s.watch(black, lemon), s.gloves(lemon)],
  },
  'outfit-270': {
    garment: [...s.oneShoulder('#4b2e22'), ...s.sarong(cream), s.ring(gold, 106)],
    shoes: s.sandal('#b07c4b'),
    extras: [s.earrings(gold), s.bracelet('#b07c4b')],
  },
  'outfit-271': {
    garment: [...s.flared(navy, 196), ...s.uniform(navy), s.collar(white), s.buttons(gold, 62, 102), ...s.belt(white, gold, 7)],
    shoes: s.wedge(white, beige),
    extras: [s.cap(white, gold), s.watch(gold, white)],
  },
  'outfit-272': {
    garment: [...s.halterTop(turquoise), ...s.shorts(turquoise), s.sideStripes(white, 156)],
    shoes: s.sandal(white),
    extras: [s.sunglasses(silver), s.watch(turquoise, white)],
  },
  'outfit-273': {
    garment: [...s.leggings(white), ...s.plunge(white), ...s.robe('#f0569b')],
    shoes: s.sandal(gold),
    extras: [s.sunglasses(white), s.necklace(gold)],
  },
  'outfit-274': {
    garment: [...s.trousers(cream), ...s.plunge('#5e6440'), ...s.belt('#b07c4b', '#b07c4b', 7)],
    shoes: s.sandal('#b07c4b'),
    extras: [s.necklace('#b07c4b'), s.bracelet('#b07c4b')],
  },
  'outfit-275': {
    garment: [...s.shorts('#c8142b'), ...s.keyhole(white, white), ...s.openJacket(navy, white), ...s.belt(navy, silver, 6)],
    shoes: s.sneaker(white, navy),
    extras: [s.sunglasses(navy), s.watch(navy, white)],
  },
  'outfit-276': {
    garment: [...s.ruffles('#f2705f', white), ...s.tube('#f2705f'), s.straps('#f2705f'), ...s.belt(white, gold, 9)],
    shoes: s.strappy(white),
    extras: [s.earrings(gold), s.bow('#f2705f')],
  },
  'outfit-277': {
    garment: [...s.pencil(beige, 214), ...s.tube(beige), s.straps(beige), ...s.robe(blush)],
    shoes: s.sandal(beige),
    extras: [s.bracelet(roseGold), s.sunglasses(blush)],
  },
  'outfit-278': {
    garment: [...s.flared('#a9c7e0', 204), s.wideStraps('#a9c7e0'), ...s.bodice('#a9c7e0'), s.sweetheartTrim(lemon, 3), ...s.belt(lemon, white, 7)],
    shoes: s.wedge(white, beige),
    extras: [s.bow(lemon), s.handbag(beige, '#b07c4b')],
  },
  'outfit-279': {
    garment: [...s.panelSkirt('#0e7c86', 30), ...s.plunge('#0e7c86'), s.chain(silver)],
    shoes: s.sandal(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-280': {
    garment: [...s.tube('#5e2750'), ...s.pencil('#c98f4e', 216, 'leopard'), s.chain(gold)],
    shoes: s.wedge(gold, beige),
    extras: [s.earrings(gold), s.sunglasses(tangerine)],
  },
  'outfit-281': {
    garment: [...s.leggings('#c8142b'), s.longSleeves('#c8142b'), ...s.keyhole('#c8142b', '#c8142b'), s.zip(silver, 30, 134)],
    shoes: s.stiletto('#c8142b'),
    extras: [s.choker(silver), s.rings(silver)],
  },
  'outfit-282': {
    garment: [...s.leggings('#141f4f'), s.longSleeves('#141f4f'), ...s.keyhole('#141f4f', card), s.legLacing(silver)],
    shoes: s.boot(black, false, -14),
    extras: [s.gloves(black), s.earrings(silver)],
  },
  'outfit-283': {
    garment: [...s.leggings(black), ...s.plunge(black), ...s.belt(black, gold, 6)],
    shoes: s.stiletto(gold),
    extras: [s.choker(gold), s.bracelet(gold)],
  },
  'outfit-284': {
    garment: [...s.leggings(cobalt), ...s.plunge(cobalt), s.cutouts(card)],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-285': {
    garment: [...s.leggings('#5e2750'), ...s.tieTop('#5e2750')],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-286': {
    garment: [...s.pencil(cream, 176), s.longSleeves(cream), ...s.tube(cream)],
    shoes: s.boot('#b07c4b', false, -46),
    extras: [s.bracelet('#b07c4b'), s.earrings(gold)],
  },
  'outfit-287': {
    garment: [...s.stockings(black, 'band'), ...s.pencil(black, 168), ...s.bodice('#f0569b'), s.lacing(silver)],
    shoes: s.platform(black),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-288': {
    garment: [...s.trousers(emerald), s.bandeau(emerald), s.chain(gold)],
    shoes: s.strappy(gold),
    extras: [s.necklace(gold), s.earrings(gold)],
  },
  'outfit-289': {
    garment: [...s.leggings(turquoise), s.bandeau(gold), s.chain(gold)],
    shoes: s.platform(gold),
    extras: [s.rings(gold), s.headpiece(gold)],
  },
  'outfit-290': {
    garment: [...s.leggings(scarlet), s.legLacing(black), ...s.bikiniTop(scarlet)],
    shoes: s.stiletto(black),
    extras: [s.choker(black), s.sunglasses(black)],
  },
  'outfit-291': {
    garment: [...s.stockings(black, 'band'), ...s.briefs('#f2705f'), s.straps('#f2705f'), ...s.bodice('#f2705f'), s.sweetheartTrim(black)],
    shoes: s.stiletto(black),
    extras: [s.choker(black), s.bow('#f2705f')],
  },
  'outfit-292': {
    garment: [...s.stockings(black), ...s.briefs(black), ...s.bodice(black), s.sweetheartTrim(white)],
    shoes: s.stiletto(black),
    extras: [s.neckBow(black), s.gloves(black)],
  },
  'outfit-293': {
    garment: [s.longSleeves('#5b6068'), ...s.briefs('#5b6068'), ...s.cropTop('#5b6068')],
    shoes: s.boot('#5b6068', false, -14),
    extras: [s.necklace(silver), s.gloves('#5b6068')],
  },
  'outfit-294': {
    garment: [...s.stockings(black, 'band'), ...s.briefs(violet), ...s.cropTop(violet)],
    shoes: s.platform(black),
    extras: [s.choker(violet), s.rings(silver)],
  },
  'outfit-295': {
    garment: [...s.stockings(black, 'fishnet'), ...s.briefs(black), ...s.bodice(black), s.lacing(silver)],
    shoes: s.platform(black),
    extras: [s.choker(silver), s.rings(silver)],
  },
  'outfit-296': {
    garment: [...s.shorts(burgundy), ...s.plunge(burgundy), ...s.belt(gold, white, 5)],
    shoes: s.platform(gold),
    extras: [s.bracelet(gold), s.earrings(gold)],
  },
  'outfit-297': {
    garment: [...s.stockings(white, 'band'), ...s.briefs(white), ...s.tieTop(white)],
    shoes: s.stiletto(white),
    extras: [s.choker(white), s.earrings(silver)],
  },
  'outfit-298': {
    garment: [...s.briefs(gold), ...s.bikiniTop(gold), ...s.openJacket(black, gold)],
    shoes: s.platform(gold),
    extras: [s.sunglasses(black), s.bracelet(gold)],
  },
  'outfit-299': {
    garment: [...s.briefs('#a4d92b'), ...s.cropTop('#a4d92b'), s.harness(black), ...s.socks('#f0569b')],
    shoes: s.boot(black, true, -14),
    extras: [s.sunglasses('#f0569b'), s.choker(black)],
  },
  'outfit-300': {
    garment: [...s.shorts(black), ...s.plunge(black), s.cutouts(card)],
    shoes: s.platform(black),
    extras: [s.choker(silver), s.gloves(black)],
  },
  'outfit-301': {
    garment: [...s.flared(cherry, 166, 'plaid'), ...s.tieTop(black), ...s.belt(black, silver, 8)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(black), s.sunglasses(black)],
  },
  'outfit-302': {
    garment: [...s.briefs('#c81d86'), ...s.oneShoulder('#c81d86')],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver), s.clutch(silver, white)],
  },
  'outfit-303': {
    garment: [...s.briefs('#c8142b'), ...s.halterTop('#c8142b'), ...s.socks(white)],
    shoes: s.sneaker(white, '#c8142b'),
    extras: [s.bracelet('#c8142b'), s.bow(white)],
  },
  'outfit-304': {
    garment: [...s.pencil(black, 163), ...s.cropTop(violet), s.harness(black)],
    shoes: s.boot(black, false, -36),
    extras: [s.choker(black), s.rings(silver)],
  },
  'outfit-305': {
    garment: [...s.briefs('#17379b', 116).map((shape) => ({ ...shape, texture: shape.fill ? 'sequin' as const : undefined })), s.straps(gold), ...s.bodice('#17379b', 'sequin')],
    shoes: s.strappy(gold),
    extras: [s.headpiece(gold), s.earrings(gold)],
  },
  'outfit-306': {
    garment: [...s.swimsuit('#bfc1c5', silver)],
    shoes: s.platform(silver),
    extras: [s.sunglasses(silver), s.bracelet(silver)],
  },
  'outfit-307': {
    garment: [...s.shorts('#5c7fa6'), ...s.tieTop('#c8142b'), ...s.belt('#b07c4b', silver, 8)],
    shoes: s.boot('#b07c4b', false, -30),
    extras: [s.sunglasses(tangerine), s.necklace(silver)],
  },
  'outfit-308': {
    garment: [...s.pencil('#b07c4b', 160), s.fringe('#b07c4b', 158, 16), ...s.halterTop('#b07c4b')],
    shoes: s.boot('#b07c4b', false, -30),
    extras: [s.necklace(gold), s.rings(gold)],
  },
  'outfit-309': {
    garment: [...s.briefs('#0e7c86'), ...s.plunge('#0e7c86'), s.chain(silver)],
    shoes: s.platform(silver),
    extras: [s.necklace(silver), s.bracelet(silver)],
  },
  'outfit-310': {
    garment: [...s.pencil('#5c7fa6', 162), s.fringe(white, 160, 5), ...s.tieTop(white)],
    shoes: s.sneaker(white, '#cfc5bd'),
    extras: [s.bracelet('#b07c4b'), s.sunglasses(white)],
  },
  'outfit-311': {
    garment: [...s.briefs(blush), ...s.bodice(blush), s.cutouts(card)],
    shoes: s.stiletto(blush),
    extras: [s.neckBow(blush), s.rings(roseGold)],
  },
  'outfit-312': {
    garment: [...s.swimsuit(scarlet, black), s.cutouts(card), s.harness(black)],
    shoes: s.platform(black),
    extras: [s.choker(black), s.rings(black)],
  },
  'outfit-313': {
    garment: [...s.shorts('#0e7c86'), ...s.cropTop('#0e7c86'), { d: 'M-3 53H3L4 91H-4Z', fill: card, frontOnly: true }],
    shoes: s.platform(silver),
    extras: [s.rings(silver), s.necklace(silver)],
  },
  'outfit-314': {
    garment: [...s.shorts(white), s.sideStripes(black, 156), ...s.halterTop(black)],
    shoes: s.boot(black, true, -24),
    extras: [s.gloves(black), s.earrings(silver)],
  },
  'outfit-315': {
    garment: [...s.briefs(scarlet), ...s.bikiniTop(scarlet), ...s.robe(black)],
    shoes: s.strappy(black),
    extras: [s.choker(black), s.earrings(scarlet)],
  },
  'outfit-316': {
    garment: [...s.briefs('#5e2750'), ...s.plunge('#5e2750'), s.cutouts(card), s.harness(silver), s.chain(silver)],
    shoes: s.strappy(silver),
    extras: [s.headpiece(silver), s.earrings(silver)],
  },
  'outfit-317': {
    garment: [...s.briefs('#c8142b'), ...s.plunge('#c8142b'), ...s.belt(black, gold, 12), s.cutouts(card)],
    shoes: s.boot(black, false, -36),
    extras: [s.gloves(black), s.choker(gold)],
  },
  'outfit-318': {
    garment: [s.longSleeves(black), ...s.briefs(black, 116), ...s.bikiniTop(black)],
    shoes: s.stiletto(black),
    extras: [s.choker(silver), s.earrings(silver)],
  },
  'outfit-319': {
    garment: [...s.stockings(white, 'band'), ...s.briefs('#a9c7e0'), s.bandeau('#a9c7e0')],
    shoes: s.platform(white),
    extras: [s.choker(white), s.bow('#a9c7e0')],
  },
  'outfit-320': {
    garment: [...s.pencil(champagne, 172), s.bandeau(champagne), s.chain(gold)],
    shoes: s.stiletto(gold),
    extras: [s.clutch(gold, white), s.earrings(gold)],
  },
  'outfit-321': {
    garment: [...s.briefs(cobalt), ...s.cropTop(cobalt)],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.rings(silver)],
  },
  'outfit-322': {
    garment: [...s.stockings(black, 'lace'), ...s.briefs(burgundy), s.bandeau(burgundy)],
    shoes: s.stiletto(black),
    extras: [s.gloves(black), s.choker(black)],
  },
  'outfit-323': {
    garment: [...s.briefs('#8fd9bd'), ...s.tieTop('#8fd9bd'), s.sideBows('#8fd9bd')],
    shoes: s.wedge(white, beige),
    extras: [s.bow('#8fd9bd'), s.bracelet(silver)],
  },
  'outfit-324': {
    garment: [...s.briefs('#d6a12c'), ...s.halterTop('#d6a12c'), s.sideBows('#d6a12c'), s.chain(gold)],
    shoes: s.sandal(gold),
    extras: [s.earrings(gold), s.sunglasses(tangerine)],
  },
  'outfit-325': {
    garment: [...s.briefs('#4b2e22'), ...s.tieTop('#4b2e22')],
    shoes: s.strappy(gold),
    extras: [s.rings(gold), s.necklace(gold)],
  },
  'outfit-326': {
    garment: [...s.briefs('#f2705f'), ...s.cropTop('#f2705f'), { d: 'M-3 53H3L4 91H-4Z', fill: card, frontOnly: true }],
    shoes: s.platform(gold),
    extras: [s.earrings(gold), s.clutch(gold, white)],
  },
  'outfit-327': {
    garment: [s.bandeau(tangerine), ...s.sarong(tangerine)],
    shoes: s.sandal(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-328': {
    garment: [...s.bikiniTop(black), ...s.sarong(black)],
    shoes: s.sandal(silver),
    extras: [s.necklace(silver), s.earrings(silver)],
  },
  'outfit-329': {
    garment: [...s.briefs(black), ...s.halterTop(black), { d: 'M-3 58H3L4 91H-4Z', fill: card, frontOnly: true }],
    shoes: s.boot(black, false, -36),
    extras: [s.choker(silver), s.rings(silver)],
  },
  'outfit-330': {
    garment: [...s.shorts('#c98f4e').map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), s.bandeau(black), s.chain(gold)],
    shoes: s.strappy(black),
    extras: [s.rings(gold), s.sunglasses(black)],
  },
  'outfit-331': {
    garment: [...s.shorts(black).map((shape) => ({ ...shape, texture: shape.fill ? 'sequin' as const : undefined })), ...s.bikiniTop('#bfc1c5'), s.ring(silver, 79)],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-332': {
    garment: [...s.pencil('#a4d92b', 161), s.ruching('#a4d92b'), s.bandeau('#a4d92b')],
    shoes: s.platform(silver),
    extras: [s.sunglasses(silver), s.rings(silver)],
  },
  'outfit-333': {
    garment: [...s.shorts('#f2705f'), ...s.bikiniTop('#f2705f')],
    shoes: s.sandal(gold),
    extras: [s.earrings(gold), s.necklace(gold)],
  },
  'outfit-334': {
    garment: [...s.pencil('#c8142b', 160), s.zip(silver, 116, 158), ...s.bikiniTop('#c8142b')],
    shoes: s.platform('#c8142b'),
    extras: [s.choker(silver), s.bracelet(silver)],
  },
  'outfit-335': {
    garment: [...s.pencil('#c81d86', 159), ...s.bikiniTop('#c81d86'), s.slash(159)],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver), s.clutch(silver, white)],
  },
  'outfit-336': {
    garment: [...s.briefs('#5e6440'), ...s.bikiniTop('#5e6440'), s.harness('#b07c4b'), s.chain(gold)],
    shoes: s.boot('#b07c4b', true, -24),
    extras: [s.choker('#b07c4b'), s.rings(gold)],
  },
  'outfit-337': {
    garment: [...s.briefs(violet), ...s.bikiniTop(violet), s.harness(black)],
    shoes: s.platform(black),
    extras: [s.choker(black), s.gloves(black)],
  },
  'outfit-338': {
    garment: [...s.briefs('#b79be0'), s.bandeau('#b79be0'), s.sideBows('#b79be0'), s.chain(silver)],
    shoes: s.strappy(silver),
    extras: [s.necklace(silver), s.bow('#b79be0')],
  },
  'outfit-339': {
    garment: [...s.briefs('#c98f4e').map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), ...s.bikiniTop('#c98f4e').map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), s.sideBows('#c98f4e'), s.chain(gold)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.sunglasses(black)],
  },
  'outfit-340': {
    garment: [...s.briefs(gold), ...s.bikiniTop(gold), s.ring(gold, 79), s.chain(gold)],
    shoes: s.platform(gold),
    extras: [s.rings(gold), s.choker(gold)],
  },
  'outfit-341': {
    garment: [...s.briefs('#a9482a'), s.bandeau('#a9482a'), s.chain(gold)],
    shoes: s.boot('#b07c4b', false, -24),
    extras: [s.necklace(gold), s.sunglasses('#b07c4b')],
  },
  'outfit-342': {
    garment: [...s.briefs('#f0569b'), ...s.bikiniTop('#f0569b'), s.sideBows('#f0569b')],
    shoes: s.platform(silver),
    extras: [s.choker('#f0569b'), s.earrings(silver)],
  },
  'outfit-343': {
    garment: [...s.briefs('#bfc1c5').map((shape) => ({ ...shape, texture: shape.fill ? 'sequin' as const : undefined })), s.bandeau('#bfc1c5')],
    shoes: s.platform(silver),
    extras: [s.headpiece(silver), s.earrings(silver)],
  },
  'outfit-344': {
    garment: [...s.briefs('#c8142b'), s.bandeau('#c8142b'), { d: 'M-4 53H4V86H-4Z', fill: card, frontOnly: true }, s.ring(gold, 69), s.sideBows('#c8142b')],
    shoes: s.platform(gold),
    extras: [s.rings(gold), s.choker('#c8142b')],
  },
  'outfit-345': {
    garment: [...s.briefs(white, 118), ...s.bikiniTop(white), s.ring(silver, 79), s.chain(silver)],
    shoes: s.strappy(silver),
    extras: [s.sunglasses(silver), s.bracelet(silver)],
  },
  'outfit-346': {
    garment: [...s.briefs(black, 120), ...s.bikiniTop(black), s.chain(gold)],
    shoes: s.stiletto(black),
    extras: [s.choker(gold), s.earrings(gold)],
  },
  'outfit-347': {
    garment: [...s.briefs(emerald, 119), s.bandeau(emerald), { d: 'M-4 53H4V86H-4Z', fill: card, frontOnly: true }, s.ring(gold, 69)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-348': {
    garment: [...s.briefs(scarlet, 122), ...s.bikiniTop(scarlet)],
    shoes: s.stiletto(scarlet),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-349': {
    garment: [...s.briefs('#141f4f', 124), ...s.bikiniTop('#141f4f'), s.ring(silver, 79)],
    shoes: s.platform(silver),
    extras: [s.choker(silver), s.rings(silver)],
  },
  'outfit-350': {
    garment: [...s.briefs('#b4643a', 123), s.bandeau('#b4643a'), { d: 'M-4 53H4V86H-4Z', fill: card, frontOnly: true }, s.ring(gold, 69)],
    shoes: s.platform(gold),
    extras: [s.rings('#b4643a'), s.sunglasses(gold)],
  },
  'outfit-351': {
    garment: [...s.gown(black, '#4a4b50'), s.longSleeves(black), ...s.keyhole(black, card)],
    shoes: s.stiletto(black),
    extras: [s.earrings(silver), s.clutch(silver, white)],
  },
  'outfit-352': {
    garment: [...s.gown(emerald, '#08402f'), ...s.plunge(emerald), s.offShoulder(emerald)],
    shoes: s.strappy(gold),
    extras: [s.choker(gold), s.rings(gold)],
  },
  'outfit-353': {
    garment: [...s.gown(deepRed, '#4f0813'), ...s.plunge(deepRed), ...s.belt(gold, white, 6)],
    shoes: s.stiletto(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-354': {
    garment: [...s.gown('#17379b', '#0c1f57'), ...s.bodice('#17379b'), s.cutouts(card)],
    shoes: s.strappy(silver),
    extras: [s.necklace(silver), s.earrings(silver)],
  },
  'outfit-355': {
    garment: [...s.panelSkirt(gold, 28), ...s.plunge(gold)],
    shoes: s.sandal(gold),
    extras: [s.headpiece(gold), s.bracelet(gold)],
  },
  'outfit-356': {
    garment: [...s.gown(violet, '#2a1140'), ...s.plunge(violet), s.cutouts(card)],
    shoes: s.platform(silver),
    extras: [s.choker(silver), s.bracelet(silver)],
  },
  'outfit-357': {
    garment: [...s.pencil(burgundy, 186), s.longSleeves(burgundy), ...s.keyhole(burgundy, card)],
    shoes: s.stiletto(burgundy),
    extras: [s.earrings(gold), s.rings(gold)],
  },
  'outfit-358': {
    garment: [...s.panelSkirt(black, 24), ...s.plunge(black), s.cutouts(card)],
    shoes: s.strappy(black),
    extras: [s.choker(silver), s.gloves(black)],
  },
  'outfit-359': {
    garment: [...s.blazer('#f0569b', 178), ...s.belt('#f0569b', gold, 8)],
    shoes: s.stiletto('#f0569b'),
    extras: [s.earrings(gold), s.clutch(gold, white)],
  },
  'outfit-360': {
    garment: [...s.panelSkirt(scarlet, 20), ...s.bodice(scarlet)],
    shoes: s.strappy(gold),
    extras: [s.choker(gold), s.earrings(gold)],
  },
  'outfit-361': {
    garment: [...s.pencil(white, 174), ...s.blouse(white, 92), ...s.belt(black, silver, 6)],
    shoes: s.stiletto(black),
    extras: [s.choker(black), s.earrings(silver)],
  },
  'outfit-362': {
    garment: [...s.slitSkirt('#0e7c86'), ...s.oneShoulder('#0e7c86')],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-363': {
    garment: [...s.slitSkirt(champagne), s.straps(champagne), ...s.bodice(champagne).slice(0, 1), s.cowl(champagne)],
    shoes: s.strappy(gold),
    extras: [s.necklace(gold), s.earrings(gold)],
  },
  'outfit-364': {
    garment: [...s.slitSkirt(tangerine), ...s.plunge(tangerine), ...s.belt(tangerine, gold, 5)],
    shoes: s.platform(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-365': {
    garment: [...s.slitSkirt('#c81d86'), ...s.plunge('#c81d86'), s.cutouts(card)],
    shoes: s.platform(silver),
    extras: [s.choker(silver), s.rings(silver)],
  },
  'outfit-366': {
    garment: [...s.pencil('#5e2750', 184), ...s.bodice('#5e2750'), s.offShoulder('#5e2750'), s.sidePanels(black, 'lace')],
    shoes: s.stiletto(black),
    extras: [s.choker(black), s.earrings('#5e2750')],
  },
  'outfit-367': {
    garment: [...s.asymmetric('#c8142b'), ...s.oneShoulder('#c8142b')],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.clutch(gold, white)],
  },
  'outfit-368': {
    garment: [...s.train(black), ...s.briefs(black), ...s.bodice(black)],
    shoes: s.strappy(black),
    extras: [s.earrings(silver), s.necklace(silver)],
  },
  'outfit-369': {
    garment: [...s.asymmetric('#9a6a3a'), ...s.plunge('#9a6a3a')],
    shoes: s.platform(gold),
    extras: [s.choker(gold), s.bracelet('#9a6a3a')],
  },
  'outfit-370': {
    garment: [...s.pencil(tangerine, 182), ...s.tube(tangerine), s.ruching(tangerine)],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.sunglasses(silver)],
  },
  'outfit-371': {
    garment: [...s.pencil(burgundy, 178), ...s.bodice(burgundy), s.lacing(black)],
    shoes: s.boot(black, false, -36),
    extras: [s.choker(black), s.gloves(black)],
  },
  'outfit-372': {
    garment: [...s.train(scarlet), ...s.briefs(scarlet), ...s.plunge(scarlet)],
    shoes: s.strappy(gold),
    extras: [s.choker(gold), s.bracelet(gold)],
  },
  'outfit-373': {
    garment: [...s.asymmetric('#bfc1c5'), ...s.plunge('#bfc1c5'), s.cutouts(card), s.chain(silver)],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver), s.clutch(silver, white)],
  },
  'outfit-374': {
    garment: [...s.pencil('#8fd9bd', 176), s.slash(176), s.straps('#8fd9bd'), ...s.bodice('#8fd9bd')],
    shoes: s.strappy(silver),
    extras: [s.necklace(silver), s.clutch(silver, white)],
  },
  'outfit-375': {
    garment: [...s.train(gold), ...s.briefs(gold), ...s.plunge(gold), s.cutouts(card)],
    shoes: s.platform(gold),
    extras: [s.headpiece(gold), s.rings(gold)],
  },
  'outfit-376': {
    garment: [...s.pencil(roseGold, 172, 'sequin'), ...s.bodice(roseGold, 'sequin')],
    shoes: s.platform(gold),
    extras: [s.rings(gold), s.clutch(gold, white)],
  },
  'outfit-377': {
    garment: [...s.pencil('#4b2e22', 175), s.ruching('#4b2e22'), ...s.plunge('#4b2e22')],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.choker(gold)],
  },
  'outfit-378': {
    garment: [...s.flared(cobalt, 172), ...s.plunge(cobalt)],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-379': {
    garment: [...s.openSkirt('#141f4f', silver), ...s.briefs('#141f4f'), s.straps('#141f4f'), ...s.bodice('#141f4f')],
    shoes: s.stiletto(silver),
    extras: [s.headpiece(silver), s.earrings(silver)],
  },
  'outfit-380': {
    garment: [...s.flared(blush, 168), ...s.bodice(blush), ...s.belt(gold, white, 5)],
    shoes: s.platform(blush),
    extras: [s.bow(blush), s.necklace(gold)],
  },
  'outfit-381': {
    garment: [...s.pencil(black, 173), ...s.bodice(black), s.cutouts(card), s.chain(gold)],
    shoes: s.strappy(black),
    extras: [s.choker(gold), s.clutch(gold, black)],
  },
  'outfit-382': {
    garment: [...s.pencil('#c8142b', 172), ...s.tube('#c8142b'), s.zip(silver, 56, 170)],
    shoes: s.stiletto('#c8142b'),
    extras: [s.choker(silver), s.earrings(silver)],
  },
  'outfit-383': {
    garment: [...s.pencil(white, 166), s.fringe(white, 164, 20), ...s.plunge(white)],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver), s.rings(silver)],
  },
  'outfit-384': {
    garment: [...s.pencil('#b79be0', 171), ...s.plunge('#b79be0'), s.chain(silver)],
    shoes: s.platform(silver),
    extras: [s.necklace(silver), s.bracelet(silver)],
  },
  'outfit-385': {
    garment: [...s.pencil('#5e6440', 170), s.straps('#5e6440'), ...s.bodice('#5e6440'), s.cutouts(card)],
    shoes: s.stiletto(gold),
    extras: [s.earrings(gold), s.rings(gold)],
  },
  'outfit-386': {
    garment: [...s.train(violet), ...s.briefs(violet), ...s.cropTop(violet)],
    shoes: s.strappy(silver),
    extras: [s.choker(silver), s.earrings(silver)],
  },
  'outfit-387': {
    garment: [...s.pencil('#d6a12c', 172), ...s.plunge('#d6a12c'), s.cutouts(card), ...s.belt(gold, '#b07c4b', 4)],
    shoes: s.boot('#b07c4b', false, -36),
    extras: [s.earrings(gold), s.bracelet('#b07c4b')],
  },
  'outfit-388': {
    garment: [...s.pencil('#c98f4e', 169).map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), ...s.plunge('#c98f4e').map((shape) => ({ ...shape, texture: shape.fill ? 'leopard' as const : undefined })), s.cutouts(card)],
    shoes: s.stiletto(black),
    extras: [s.rings(gold), s.choker(black)],
  },
  'outfit-389': {
    garment: [...s.flared(black, 167), ...s.plunge(black), s.cutouts(card)],
    shoes: s.boot(black, true, -36),
    extras: [s.choker(silver), s.sunglasses(black)],
  },
  'outfit-390': {
    garment: [...s.pencil('#f4ecdb', 178), s.slash(178), ...s.cropTop('#f4ecdb')],
    shoes: s.stiletto('#f4ecdb'),
    extras: [s.necklace(pearl), s.earrings(pearl)],
  },
  'outfit-391': {
    garment: [...s.pencil(emerald, 180), ...s.halterTop(emerald), s.chain(gold)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.clutch(gold, white)],
  },
  'outfit-392': {
    garment: [...s.pencil('#bfc1c5', 166, 'sequin'), s.slash(166), ...s.plunge('#bfc1c5').map((shape) => ({ ...shape, texture: shape.fill ? 'sequin' as const : undefined }))],
    shoes: s.platform(silver),
    extras: [s.headpiece(silver), s.bracelet(silver)],
  },
  'outfit-393': {
    garment: [...s.pencil(cherry, 167), ...s.bodice(cherry), s.openFront(card), s.lacing(black)],
    shoes: s.platform(black),
    extras: [s.choker(black), s.gloves(black)],
  },
  'outfit-394': {
    garment: [...s.pencil('#5b6068', 174), ...s.tieTop('#5b6068')],
    shoes: s.platform(black),
    extras: [s.choker(silver), s.sunglasses(silver)],
  },
  'outfit-395': {
    garment: [...s.pencil(navy, 165), ...s.bodice(navy), s.openFront(card), s.ring(gold, 72), s.ring(gold, 96)],
    shoes: s.stiletto(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-396': {
    garment: [...s.pencil('#f2705f', 170), ...s.bodice('#f2705f'), s.openFront(card), s.cutouts(card)],
    shoes: s.strappy(silver),
    extras: [s.earrings(silver), s.rings(silver)],
  },
  'outfit-397': {
    garment: [...s.pencil(violet, 164), ...s.bodice(violet), s.openFront(card), s.cutouts(card), s.chain(silver)],
    shoes: s.boot(black, false, -36),
    extras: [s.choker(silver), s.clutch(silver, black)],
  },
  'outfit-398': {
    garment: [...s.ruffles('#5e2750', black), s.bandeau('#5e2750')],
    shoes: s.platform(black),
    extras: [s.choker(black), s.bow('#5e2750')],
  },
  'outfit-399': {
    garment: [...s.train(emerald), ...s.briefs(emerald), s.bandeau(emerald), s.chain(gold)],
    shoes: s.sandal(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
  'outfit-400': {
    garment: [...s.train(black), ...s.briefs(black, 116), ...s.bikiniTop(black), s.chain(gold)],
    shoes: s.stiletto(gold),
    extras: [s.choker(gold), s.gloves(black)],
  },
  'outfit-401': {
    garment: [...s.pencil('#b4643a', 177), s.bandeau('#b4643a'), s.chain(gold)],
    shoes: s.platform(gold),
    extras: [s.earrings('#b4643a'), s.rings(gold)],
  },
  'outfit-402': {
    garment: [...s.train(cherry), ...s.briefs(cherry, 122), ...s.bikiniTop(cherry), s.ring(silver, 79)],
    shoes: s.platform(silver),
    extras: [s.choker(silver), s.earrings(silver)],
  },
  'outfit-403': {
    garment: [...s.train(white), ...s.briefs(white, 118), s.bandeau(white), { d: 'M-4 53H4V86H-4Z', fill: card, frontOnly: true }, s.ring(silver, 69)],
    shoes: s.stiletto(silver),
    extras: [s.headpiece(silver), s.choker(silver)],
  },
  'outfit-404': {
    garment: [...s.bikiniTop('#c8142b'), ...s.sarong('#c8142b'), s.chain(silver)],
    shoes: s.strappy(silver),
    extras: [s.choker(silver), s.bracelet(silver)],
  },
  'outfit-405': {
    garment: [...s.pencil('#a4d92b', 167), ...s.bikiniTop('#a4d92b'), s.chain(silver)],
    shoes: s.platform(silver),
    extras: [s.earrings(silver), s.bracelet(silver)],
  },
  'outfit-406': {
    garment: [...s.pencil('#f0569b', 162), s.feathers('#f0569b', 162, 37), ...s.bikiniTop('#f0569b'), s.chain(silver)],
    shoes: s.platform('#f0569b'),
    extras: [s.choker('#f0569b'), s.earrings(silver)],
  },
  'outfit-407': {
    garment: [s.bandeau('#b07c4b'), ...s.sarong('#b07c4b')],
    shoes: s.sandal(gold),
    extras: [s.earrings(gold), s.necklace(gold)],
  },
  'outfit-408': {
    garment: [...s.pencil(scarlet, 167), s.slash(167), s.bandeau(scarlet), s.chain(gold)],
    shoes: s.stiletto(scarlet),
    extras: [s.choker(gold), s.earrings(gold)],
  },
  'outfit-409': {
    garment: [...s.pencil(black, 165), s.slash(165), ...s.bikiniTop(black), s.chain(gold)],
    shoes: s.strappy(black),
    extras: [s.choker(gold), s.rings(gold)],
  },
  'outfit-410': {
    garment: [...s.pencil('#0e7c86', 164), s.slash(164), s.bandeau('#0e7c86'), { d: 'M-4 53H4V86H-4Z', fill: card, frontOnly: true }, s.ring(gold, 69), s.chain(gold)],
    shoes: s.strappy(gold),
    extras: [s.earrings(gold), s.bracelet(gold)],
  },
}
