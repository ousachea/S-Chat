import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js'
import { TessellateModifier } from 'three/examples/jsm/modifiers/TessellateModifier.js'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { OutfitBack } from '../data/outfitBacks'
import type { Sketch } from '../data/outfitSketches'
import { accessoryFinish, createFabrics, finishOf } from './fabricMaterial'
import { backDetails, backStraps, detail, fabrics, mannequin, meshKeyhole, type Shape, type Shoe } from './sketch'
import { createStudio } from './studio'
import { floorBelow, wearAccessory, wearShoe, type LegAt } from './wear'

const BACKGROUND = '#f3e6e2'
const MANNEQUIN = '#cbbfb8'
const LAYER = 0.22

/** `base` is the uncut outline of a back panel: it sets the curve, while the cut outline sets where the cloth is. */
type Panel = Shape & { base?: THREE.Vector2[] }
type Depth = (x: number, y: number) => number | undefined

interface Round {
  depth: Depth
  /** Distance around the body instead of across it, so triangles stay even where the cloth turns away at the sides. */
  wrap: (x: number, y: number) => number
  unwrap: (u: number, y: number) => number
  /** Like `wrap`, but true to size at every height, for fabric patterns. */
  around: (x: number, y: number) => number
}

/** Rounds an outline into an elliptical tube: deepest in the middle, zero at the sides so front and back meet. */
function roundOutline(points: THREE.Vector2[]): Round {
  const heights = points.map((p) => p.y)
  const [top, bottom] = [Math.min(...heights), Math.max(...heights)]
  const rows = new Map<number, number[]>()
  const rowAt = (y: number) => {
    let row = rows.get(y)
    if (!row) rows.set(y, (row = crossings(points, THREE.MathUtils.clamp(y, top + 0.05, bottom - 0.05))))
    return row
  }

  // Trousers and shorts split into two tubes where a gap opens near the middle.
  let gap = Infinity
  for (let y = Math.max(125, top + 5); y < bottom - 12; y++) {
    const row = rowAt(y)
    if (row.length > 2 && Math.abs(row[1]! + row[2]!) < 8) {
      gap = y
      break
    }
  }
  const legs = gap < Infinity
  // Where one side ends higher than the other, the shorter one is measured from its last full row.
  let lastSplit = gap
  for (let y = gap; y < bottom; y++) if (rowAt(y).length > 2) lastSplit = y

  // At a curved or slanted hem the outline runs inward, which would pinch the cloth shut; keep the width from just above.
  // Swimsuit bottoms are narrow there and should close.
  const base = points.filter((p) => p.y > bottom - 14).map((p) => p.x)
  const hasHem = !legs && bottom - top > 50 && Math.max(...base) - Math.min(...base) > 30
  let [hemLeft, hemRight] = [Infinity, Infinity]
  if (hasHem) {
    let before = rowAt(top + 0.6 * (bottom - top))
    for (let y = top + 0.6 * (bottom - top) + 1; y < bottom; y++) {
      const row = rowAt(y)
      if (hemLeft === Infinity && row[0]! - before[0]! > 1.5) hemLeft = y - 1
      if (hemRight === Infinity && before[before.length - 1]! - row[row.length - 1]! > 1.5) hemRight = y - 1
      before = row
    }
  }

  const edges = (y: number, row = rowAt(y)): [number, number] => {
    const [left, right] = [row[0] ?? 0, row[row.length - 1] ?? 0]
    return [
      y > hemLeft ? Math.min(left, rowAt(hemLeft)[0]!) : left,
      y > hemRight ? Math.max(right, rowAt(hemRight).at(-1)!) : right,
    ]
  }
  /** The tube that x belongs to: the whole width, or one leg. */
  const tubeAt = (isRight: boolean, y: number): [number, number] => {
    const row = rowAt(y)
    const [left, right] = edges(y, row)
    if (!legs) return [left, right]
    if (y < gap) return isRight ? [0, right] : [left, 0]
    // Past the end of one side, only the other is still in this row.
    if (row.length < 3 && isRight === left + right > 0) return [left, right]
    const pair = row.length < 3 ? rowAt(lastSplit) : row
    return isRight ? [pair.at(-2)!, pair.at(-1)!] : [pair[0]!, pair[1]!]
  }
  const angle = (x: number, [left, right]: [number, number]) =>
    right - left < 0.01 ? 0 : Math.asin(THREE.MathUtils.clamp((2 * x - left - right) / (right - left), -1, 1))
  const ellipse = (x: number, left: number, right: number) => 0.6 * Math.sqrt(Math.max(0, (x - left) * (right - x)))

  // Skirts fall in folds that deepen toward the hem: wide ones most, fitted ones barely.
  const width = (y: number) => edges(y)[1] - edges(y)[0]
  const skirt = hasHem && top < 125 && bottom > 158
  const flare = skirt ? width(bottom - 12) / Math.max(40, width(Math.max(top + 1, 114))) : 0
  const fold = !skirt ? 0 : flare > 1.9 ? 3.4 : bottom > 230 ? 1.8 : 0.5

  const depth: Depth = (x, y) => {
    if (y < top - 1 || y > bottom + 1) return undefined
    const [left, right] = edges(y)
    if (x < left - 0.5 || x > right + 0.5) return undefined
    const whole = ellipse(x, left, right)
    if (legs) {
      const [from, to] = tubeAt(x >= 0, y)
      if (y >= gap && (x < from - 0.5 || x > to + 0.5)) return undefined
      return THREE.MathUtils.lerp(whole, ellipse(x, from, to), THREE.MathUtils.smoothstep(y, gap - 32, gap))
    }
    if (!fold || y < 120) return whole
    const drop = (y - 120) / (bottom - 120)
    return Math.max(0, whole + fold * drop * Math.cos(angle(x, [left, right]) * 9) * Math.min(1, whole / 8))
  }

  const radius = (Math.max(...points.map((p) => p.x)) - Math.min(...points.map((p) => p.x))) / (legs ? 4 : 2)
  const SPLIT = 0.05
  return {
    depth,
    wrap(x, y) {
      const turn = angle(x, tubeAt(x >= 0, y))
      if (!legs) return turn * radius
      return x >= 0 ? (turn + Math.PI / 2) * radius + SPLIT : (turn - Math.PI / 2) * radius - SPLIT
    },
    unwrap(u, y) {
      const [left, right] = tubeAt(u >= 0, y)
      const turn = !legs ? u / radius : u >= 0 ? Math.max(0, u - SPLIT) / radius - Math.PI / 2 : Math.min(0, u + SPLIT) / radius + Math.PI / 2
      return (left + right) / 2 + ((right - left) / 2) * Math.sin(turn)
    },
    around(x, y) {
      const span = tubeAt(x >= 0, y)
      return (span[0] + span[1]) / 2 + (angle(x, span) * (span[1] - span[0])) / 2
    },
  }
}

/** The x positions where an outline crosses one height, left to right. */
function crossings(points: THREE.Vector2[], y: number) {
  const hits: number[] = []
  for (let i = 0; i < points.length; i++) {
    const a = points[i]!
    const b = points[(i + 1) % points.length]!
    if (a.y > y !== b.y > y) hits.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x))
  }
  return hits.sort((a, b) => a - b)
}

function fabricTexture(name: NonNullable<Shape['texture']>) {
  const { size, marks } = fabrics[name]
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const pen = canvas.getContext('2d')!
  pen.scale(128 / size, 128 / size)
  pen.lineCap = 'round'
  for (const mark of marks) {
    const path = new Path2D(mark.d)
    if (mark.fill) {
      pen.fillStyle = mark.fill
      pen.fill(path)
    }
    if (mark.stroke) {
      pen.strokeStyle = mark.stroke
      pen.lineWidth = mark.width ?? 1
      pen.stroke(path)
    }
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  texture.repeat.setScalar(1 / size)
  texture.anisotropy = 16
  return texture
}

/** Splits long segments so a straight line can follow a curved surface. */
function resample(points: THREE.Vector2[], step: number) {
  const out: THREE.Vector2[] = [points[0]!]
  for (let i = 1; i < points.length; i++) {
    const [a, b] = [points[i - 1]!, points[i]!]
    const steps = Math.max(1, Math.ceil(a.distanceTo(b) / step))
    for (let k = 1; k <= steps; k++) out.push(a.clone().lerp(b, k / steps))
  }
  return out
}

/** Orders the triangles so normals point away from the body; lighting and shadows depend on it. */
function faceOut(geometry: THREE.BufferGeometry, side: 1 | -1) {
  geometry.computeVertexNormals()
  let normal = geometry.getAttribute('normal')
  let sum = 0
  for (let i = 0; i < normal.count; i++) sum += normal.getZ(i)
  if (sum * side < 0 && geometry.index) {
    const index = geometry.index
    for (let i = 0; i < index.count; i += 3) {
      const second = index.getX(i + 1)
      index.setX(i + 1, index.getX(i + 2))
      index.setX(i + 2, second)
    }
    geometry.computeVertexNormals()
    normal = geometry.getAttribute('normal')
  }
  // Front and back are separate meshes; facing their shared edge straight sideways hides the seam.
  const position = geometry.getAttribute('position')
  const out = new THREE.Vector3()
  for (let i = 0; i < normal.count; i++) {
    if (position.getZ(i) !== 0 || Math.abs(normal.getX(i)) < 0.2) continue
    out.set(normal.getX(i), normal.getY(i), 0).normalize()
    normal.setXYZ(i, out.x, out.y, 0)
  }
  return geometry
}

interface Spot { x: number; z: number; u: number; out: THREE.Vector3 }

/** Places a point on a surface and finds which way is out from it. */
function spotOn(surface: (x: number, y: number) => number, x: number, y: number, u: number): Spot {
  const z = surface(x, y)
  const out = new THREE.Vector3(surface(x - 0.3, y) - surface(x + 0.3, y), surface(x, y + 0.3) - surface(x, y - 0.3), 0.6).normalize()
  return { x, z, u, out }
}

/** Moves a flat mesh onto the body, then out by `lift` along the surface so layers never touch, even at the sides. */
function drape(flat: THREE.BufferGeometry, spotAt: (x: number, y: number) => Spot, lift: number) {
  flat.deleteAttribute('normal')
  flat.deleteAttribute('uv')
  const position = flat.getAttribute('position')
  const uv = new Float32Array(position.count * 2)
  // Neighboring triangles repeat their corners, so each one is worked out once.
  const known = new Map<string, Spot>()
  for (let i = 0; i < position.count; i++) {
    const [flatX, y] = [position.getX(i), position.getY(i)]
    const corner = `${flatX},${y}`
    const spot = known.get(corner) ?? spotAt(flatX, y)
    known.set(corner, spot)
    const { x, z, u, out } = spot
    // Side seams stay in the middle so front and back still meet.
    if (z < 0.05) position.setXYZ(i, x + Math.sign(out.x) * lift, -y, 0)
    else position.setXYZ(i, x + out.x * lift, -y + out.y * lift, z + out.z * lift)
    uv.set([u, -y], i * 2)
  }
  flat.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  return faceOut(mergeVertices(flat, 0.01), 1)
}

const loader = new SVGLoader()

function parse(shape: Shape) {
  return loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${shape.d}"/></svg>`).paths[0]
}

const toPath = (points: THREE.Vector2[]) => `M${points.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join('L')}Z`

/** Where the cloth starts at each x, for backs that are not closed. */
function necklineCut(top: OutfitBack['top'], bottom: number): (x: number) => number {
  const scoop = (half: number, depth: number) => (x: number) =>
    Math.abs(x) < half ? 30 + (Math.min(depth, bottom - 8) - 30) * Math.sqrt(1 - (x / half) ** 2) : -Infinity
  switch (top) {
    case 'low': return scoop(23, 88)
    case 'open': case 'tied': case 'strings': case 'single': case 'cross': return scoop(28, 107)
    case 'racer': return (x) => (Math.abs(x) < 9 ? -Infinity : 32 + Math.min(1, (Math.abs(x) - 9) / 18) * Math.min(44, bottom - 48))
    case 'laced': return (x) => (Math.abs(x) < 6 ? bottom - 7 : -Infinity)
    default: return () => -Infinity
  }
}

/** Rebuilds a front outline as a back panel: fills in the front neckline, then cuts the back one. */
function backPanel(outlines: THREE.Vector2[][], top: OutfitBack['top'], limit = Infinity) {
  const all = outlines.flat()
  const from = Math.min(...all.map((p) => p.y)) + 0.2
  const to = Math.max(...all.map((p) => p.y)) - 0.2
  const rows: { y: number; left: number; right: number }[] = []
  const count = Math.ceil((to - from) / 2)
  for (let i = 0; i <= count; i++) {
    const y = from + ((to - from) * i) / count
    const hits = outlines.flatMap((points) => crossings(points, y))
    if (hits.length > 1) rows.push({ y, left: Math.max(-limit, Math.min(...hits)), right: Math.min(limit, Math.max(...hits)) })
  }
  const sides = (kept: typeof rows) => [
    ...kept.map((row) => new THREE.Vector2(row.right, row.y)),
    ...kept.map((row) => new THREE.Vector2(row.left, row.y)).reverse(),
  ]
  const base = sides(rows)
  const cut = necklineCut(top, to)
  const start = rows.findIndex((row) => row.y >= cut(row.right) && row.y >= cut(row.left))
  const kept = rows.slice(Math.max(0, start))
  const { left, right } = kept[0]!
  const edge: THREE.Vector2[] = []
  for (let x = Math.ceil(left) + 1; x < right - 1; x += 1.5) {
    const cloth = rows.find((row) => row.left <= x && row.right >= x)
    edge.push(new THREE.Vector2(x, Math.min(to - 4, Math.max(cloth?.y ?? kept[0]!.y, cut(x)))))
  }
  return { d: toPath([...sides(kept), ...edge]), base }
}

/** Turns the front of an outfit into what is seen from behind. */
function backOf(garment: Shape[], back: OutfitBack): Panel[] {
  const shapes: Panel[] = []
  let hem = 0
  let color: string | undefined
  let trimColor: string | undefined
  const reach = (shape: Shape) => {
    const ys = parse(shape)?.subPaths.flatMap((path) => path.getPoints(8).map((p) => p.y)) ?? []
    return { from: Math.min(...ys), to: Math.max(...ys) }
  }
  for (const shape of garment) {
    if (shape.frontOnly) {
      color ??= shape.fill
      continue
    }
    if (!shape.fill) {
      // Thin lines are front seams; wide ones are straps and bands that go around.
      if (shape.texture || shape.allAround || (shape.width ?? 0) >= 2.3) shapes.push(shape)
      continue
    }
    if (shape.fill === BACKGROUND) continue
    // A halter drawn over a longer bodice of the same cloth is one piece; keep only the bodice.
    const isHalter = reach(shape).to < 100 && garment.some((other) => other !== shape && other.fill === shape.fill && !other.frontOnly && reach(other).from < 60 && reach(other).to > 108 && reach(other).to < 120)
    const outlines = (parse(shape)?.toShapes() ?? []).map((outline) => outline.getPoints(10))
    const isPlain = (points: THREE.Vector2[]) => Math.min(...points.map((p) => p.y)) >= 100 && Math.abs(THREE.ShapeUtils.area(points)) >= 120
    if (!shape.joinBack && outlines.every(isPlain)) {
      if (outlines.length === 1) {
        hem = Math.max(hem, reach(shape).to)
        trimColor = shape.fill
      }
      shapes.push(shape)
      continue
    }
    const { joinBack, stroke, ...look } = shape
    if (joinBack) shapes.push({ ...look, ...backPanel(outlines, 'closed', Math.min(...outlines.flat().map((p) => p.y)) < 100 ? 44 : Infinity) })
    for (const points of outlines) {
      const [xs, ys] = [points.map((p) => p.x), points.map((p) => p.y)]
      const crosses = Math.min(...xs) < -5 && Math.max(...xs) > 5
      // Badges and buttons stay on the front; a small piece out past the shoulder is a sleeve.
      if (Math.abs(THREE.ShapeUtils.area(points)) < 120 && Math.max(...xs.map(Math.abs)) < 36) continue
      if (crosses && (joinBack || isHalter)) continue
      if (crosses) hem = Math.max(hem, Math.max(...ys))
      if (crosses && Math.min(...ys) < 100) {
        color = shape.fill
        shapes.push({ ...look, ...backPanel([points], back.top) })
      } else {
        if (crosses) trimColor = shape.fill
        shapes.push({ ...look, d: toPath(points), ...(shape.stroke && shape.width && { stroke, width: shape.width }) })
      }
    }
  }
  const main = color ?? trimColor ?? '#1c1a1c'
  const straps = backStraps[back.top]
  if (straps) shapes.push(straps(main))
  if (back.top === 'keyhole') shapes.push(meshKeyhole)
  const covered = ['closed', 'strapless', 'straps', 'sheer'].includes(back.top) && (!trimColor || trimColor === main) && garment.some((shape) => shape.fill && reach(shape).from < 60 && reach(shape).to > 108)
  for (const key of back.details) shapes.push(...(backDetails[key]?.(trimColor ?? main, hem, covered) ?? []))
  return shapes
}

type Look = (shape: Shape, layer: number, color?: string, map?: THREE.Texture) => THREE.Material

function buildPiece(shapes: Panel[], look: Look, { side = 'both' as 'both' | 'front' | 'back', under = [] as Depth[] } = {}) {
  const group = new THREE.Group()
  const surfaces: Depth[] = [...under]
  const surfaceAt: Depth = (x, y) => {
    let deepest: number | undefined
    for (const surface of surfaces) {
      const depth = surface(x, y)
      if (depth !== undefined && (deepest === undefined || depth > deepest)) deepest = depth
    }
    return deepest
  }

  function add(geometry: THREE.BufferGeometry, surface: THREE.Material) {
    if (side !== 'back') group.add(new THREE.Mesh(geometry, surface))
    if (side !== 'front') group.add(new THREE.Mesh(faceOut(geometry.clone().scale(1, 1, -1), -1), surface))
  }

  shapes.forEach((shape, layer) => {
    const lift = (layer + 1) * LAYER
    const path = parse(shape)
    if (!path) return

    if (shape.fill || shape.texture) {
      const whole = shape.base ?? (shape.cutFrom && parse({ d: shape.cutFrom })?.toShapes()[0]?.getPoints(16))
      for (const outline of path.toShapes()) {
        const dense = (path: THREE.Path) => {
          const points = path.getPoints(16)
          return resample(points[0]!.equals(points.at(-1)!) ? points : [...points, points[0]!], 3).slice(0, -1)
        }
        const points = dense(outline)
        const own = roundOutline(whole || points)
        const below = [...surfaces]
        // Triangulated after wrapping: the other way round, thin triangles fold over each other near the sides.
        const wrap = (path: THREE.Vector2[]) => path.map(({ x, y }) => new THREE.Vector2(own.wrap(x, y), y))
        const panel = new THREE.Shape(wrap(points))
        panel.holes.push(...outline.holes.map((hole) => new THREE.Path(wrap(dense(hole)))))
        const surface = (x: number, y: number) => Math.max(own.depth(x, y) ?? 0, ...below.map((depth) => depth(x, y) ?? 0))
        const geometry = drape(new TessellateModifier(3.4, 24).modify(new THREE.ShapeGeometry(panel)), (u, y) => {
          const x = own.unwrap(u, y)
          return spotOn(surface, x, y, own.around(x, y))
        }, lift)
        if (shape.fill) add(geometry, look(shape, layer, shape.fill))
        if (shape.texture) {
          add(geometry.clone().translate(0, 0, 0.08), look(shape, layer + 0.5, undefined, fabricTexture(shape.texture)))
        }
        surfaces.push(own.depth)
      }
    }

    if (shape.stroke && shape.stroke !== 'none') {
      const width = shape.width ?? 0.7
      for (const sub of path.subPaths) {
        const points = resample(sub.getPoints(10), 1.4)
        // Past the edge of the cloth (straps, fringe) a line keeps the depth it had at the edge.
        const depths = points.map((p) => surfaceAt(p.x, p.y))
        let last = depths.find((depth) => depth !== undefined) ?? 0
        const solid = depths.map((depth) => (last = depth ?? last))
        const depthAt = (x: number, y: number) => {
          const cloth = surfaceAt(x, y)
          if (cloth !== undefined) return cloth
          let nearest = 0
          let best = Infinity
          points.forEach((p, i) => {
            const distance = (p.x - x) ** 2 + (p.y - y) ** 2
            if (distance < best) [best, nearest] = [distance, i]
          })
          return solid[nearest]!
        }
        const flat = SVGLoader.pointsToStroke(points, SVGLoader.getStrokeStyle(width, shape.stroke, 'round', 'round'))
        if (flat) add(drape(flat, (x, y) => spotOn(depthAt, x, y, x), lift + 0.12), look(shape, layer + 0.7, shape.stroke))
      }
    }
  })
  return { group, surfaceAt }
}

export type Figure = 'outline' | 'none'

export function createOutfitScene(canvas: HTMLCanvasElement, sketch: Sketch, back: OutfitBack, materials: string[]) {
  const studio = createStudio(canvas)
  const { scene, camera, render } = studio

  const cloth = createFabrics()
  const layered = (shape: Shape, layer: number): THREE.MeshPhysicalMaterialParameters => {
    const opacity = shape.opacity ?? 1
    // Sheer cloth shows only its near side, or the far side would darken it in patches.
    return { side: opacity < 1 ? THREE.FrontSide : THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -layer * 2, opacity, transparent: opacity < 1 }
  }
  const skin = { roughness: 0.7 }
  const [mainFabric = '', ...otherFabrics] = materials
  // The first fabric listed is the main garment; a second one belongs to the piece in another color.
  const second = otherFabrics.find((name) => !/lace|fishnet|trim|braid|piping|embroidery|ribbon|lining|fringe|chiffon|mesh|feather/.test(name)) ?? mainFabric
  const mainColor = sketch.garment.find((shape) => shape.fill && shape.fill !== BACKGROUND && (shape.opacity ?? 1) === 1)?.fill
  const lookOf = (finish: (color: string) => ReturnType<typeof finishOf>): Look => (shape, layer, color, map) => {
    if (color === BACKGROUND) return cloth.material(MANNEQUIN, skin, { ...layered(shape, layer), name: 'opening' })
    if (map) return cloth.material('#ffffff', { roughness: 0.6 }, { ...layered(shape, layer), map, transparent: true })
    const seam = !shape.fill && (shape.width ?? 0.7) <= 1.2 && mainColor && color === detail(mainColor)
    return cloth.material(seam ? `#${new THREE.Color(mainColor).lerp(new THREE.Color(color), 0.3).getHexString()}` : color ?? '#ffffff', finish(color ?? ''), layered(shape, layer))
  }
  const garmentLook = lookOf((color) => {
    if (['#c5a052', '#9fa2a8'].includes(color) && color !== mainColor) return accessoryFinish(color)
    return finishOf(color === mainColor ? mainFabric : second)
  })
  const accessoryLook = lookOf(accessoryFinish)

  const add = (piece: THREE.Object3D, parent: THREE.Object3D = scene) => {
    piece.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      object.castShadow = !object.material.transparent
      object.receiveShadow = true
    })
    parent.add(piece)
  }
  const body = mannequin(MANNEQUIN)
  const torso = roundOutline(parse(body[0]!)!.toShapes()[0]!.getPoints(16)).depth
  // Straps across bare skin need the body itself as their surface.
  const under: Depth[] = [(x, y) => { const depth = torso(x, y); return depth === undefined ? undefined : depth * 0.82 + 0.8 }]
  const front = buildPiece(sketch.garment, garmentLook, { side: 'front', under })
  const behind = buildPiece(backOf(sketch.garment, back), garmentLook, { side: 'back', under })
  front.group.position.y = behind.group.position.y = 155
  add(front.group)
  add(behind.group)
  const skinLook: Look = (shape, layer, color) => cloth.material(color!, skin, layered(shape, layer))
  const { group: trunk } = buildPiece(body, skinLook)
  // Slimmer than the clothes and drawn behind them, so it never shows through the cloth.
  trunk.scale.set(0.96, 1, 0.76)
  // The first two meshes are the front and back of the torso; the arms and head are rounder than it.
  trunk.children.slice(2).forEach((part) => part.scale.setZ(1.3))
  trunk.position.y = 155
  const figure = new THREE.Group().add(trunk)

  const outlineOf = (shape: Shape) => parse(shape)!.toShapes()[0]!.getPoints(16)
  const legs = outlineOf(body[0]!)
  const legAt: LegAt = (y) => {
    const row = crossings(legs, y)
    const [inner, outer] = [row.at(-2)! * 0.96, row.at(-1)! * 0.96]
    return { center: (inner + outer) / 2, half: (outer - inner) / 2 }
  }
  const head = roundOutline(outlineOf(body[2]!)).depth
  /** The front of the dressed body, for things that lie on it. */
  const bodyFront: Depth = (x, y) => {
    const depths: number[] = []
    const skinDepth = under[0]!(x, y)
    if (skinDepth !== undefined) depths.push(skinDepth)
    const headDepth = head(x / 0.96, y)
    if (headDepth !== undefined) depths.push(headDepth + 1.4)
    const clothDepth = sketch.garment.length ? front.surfaceAt(x, y) : undefined
    // Clear of every layer of cloth, not only the deepest.
    if (clothDepth !== undefined && clothDepth !== skinDepth) depths.push(clothDepth + sketch.garment.length * LAYER)
    return depths.length ? Math.max(...depths) : undefined
  }
  const dressed = new THREE.Box3()
  const wear = (shapes: Shape[], side: 'both' | 'front' | 'back', on?: Depth) => buildPiece(shapes, accessoryLook, { side, under: on ? [on] : [] }).group
  for (const shapes of sketch.extras) {
    wearAccessory(shapes, wear, bodyFront, (color) => cloth.material(color, accessoryFinish(color), {})).forEach((piece) => {
      add(piece)
      dressed.expandByObject(piece)
    })
  }
  const shoeKind = sketch.shoes[0]!.kind as Shoe
  const roundOf = (d: string) => roundOutline(outlineOf({ d })).depth
  for (const side of [1, -1] as const) {
    const { shoe } = wearShoe(sketch.shoes, side, wear, legAt, roundOf)
    const { foot } = wearShoe(sketch.shoes, side, (shapes) => buildPiece(shapes, skinLook).group, legAt, roundOf)
    add(shoe)
    if (foot) figure.add(foot)
  }
  const floorY = floorBelow(shoeKind)
  const top = Math.max(181, dressed.max.y)
  figure.traverse((object) => {
    if (object instanceof THREE.Mesh) Object.assign(object.material, { polygonOffsetFactor: 1, polygonOffsetUnits: 60 })
  })
  add(figure)

  // The view is part of a scrolling page, so a plain wheel scrolls the page. A trackpad pinch arrives as Ctrl and wheel.
  const letPageScroll = (event: WheelEvent) => { if (!event.ctrlKey) event.stopImmediatePropagation() }
  canvas.addEventListener('wheel', letPageScroll, { capture: true, passive: true })
  const controls = new OrbitControls(camera, canvas)
  canvas.style.touchAction = 'pan-y'
  controls.enablePan = false
  controls.minDistance = 160
  controls.maxDistance = 1400

  let distance = 640

  // The outline is a slightly larger dark copy, pushed back so it is seen only past the edges of the figure itself.
  const ink = new THREE.MeshBasicMaterial({ color: '#4a3138', side: THREE.BackSide, polygonOffset: true, polygonOffsetUnits: 12000 })
  ink.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += normal * 1.2;')
  }
  const bodyMeshes = new Set<THREE.Object3D>()
  figure.traverse((object) => bodyMeshes.add(object))
  const outline = figure.clone()
  outline.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return
    object.material = ink
    object.castShadow = object.receiveShadow = false
  })
  scene.add(outline)

  function showFigure(mode: Figure) {
    figure.visible = mode !== 'none'
    outline.visible = mode === 'outline'
    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      const isOpening = object.material.name === 'opening'
      if (!isOpening && !bodyMeshes.has(object)) return
      // Openings are painted on as bare mannequin, so they go when it does.
      if (isOpening) object.visible = mode !== 'none'
      // The body hides what is behind it but is not drawn, so the backdrop shows through.
      object.material.colorWrite = false
      object.renderOrder = -1
      object.castShadow = false
    })
    render()
  }

  let turning = 0
  const stopTurning = () => cancelAnimationFrame(turning)
  controls.addEventListener('start', stopTurning)

  function turnTo(degrees: number, smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stopTurning()
    const angle = THREE.MathUtils.degToRad(degrees)
    const { target } = controls
    target.set(0, (top + floorY) / 2 - 2, 0)
    const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target))
    const to = new THREE.Spherical().setFromVector3(new THREE.Vector3(Math.sin(angle) * distance, 40, Math.cos(angle) * distance).sub(target))
    // Go around the shorter way.
    const turn = Math.atan2(Math.sin(to.theta - from.theta), Math.cos(to.theta - from.theta))
    const start = performance.now()
    const step = (now: number) => {
      const eased = smooth ? THREE.MathUtils.smoothstep(now - start, 0, 450) : 1
      const at = new THREE.Spherical(
        THREE.MathUtils.lerp(from.radius, to.radius, eased),
        THREE.MathUtils.lerp(from.phi, to.phi, eased),
        from.theta + turn * eased,
      )
      camera.position.setFromSpherical(at).add(target)
      controls.update()
      render()
      if (eased < 1) turning = requestAnimationFrame(step)
    }
    step(start)
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    studio.resize(width, height)
    // Fit the figure with its shoes, or its arm span on narrow screens.
    distance = Math.max(top - floorY + 24, 190 / camera.aspect) / (2 * Math.tan(THREE.MathUtils.degToRad(16))) + 40
    render()
  }

  controls.addEventListener('change', render)
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  showFigure('outline')
  turnTo(25, false)

  function dispose() {
    observer.disconnect()
    stopTurning()
    controls.dispose()
    canvas.removeEventListener('wheel', letPageScroll, { capture: true })
    scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return
      object.geometry.dispose()
      object.material.map?.dispose()
      object.material.dispose()
    })
    cloth.dispose()
    studio.dispose()
  }

  return {
    turnTo,
    showFigure,
    setBlur(on: boolean) {
      studio.setBlur(on)
      render()
    },
    dispose,
  }
}
