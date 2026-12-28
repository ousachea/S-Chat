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
}
