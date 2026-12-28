import * as THREE from 'three'
import type { Accessory, Shape, Shoe } from './sketch'

/** Drawing coordinates: x from the center of the body, y down. The figure stands with its ankles at ANKLE. */
const ANKLE = { x: 16, y: 291 }
const SHOE_SCALE = 0.85

/** Where the ankle meets each shoe drawing, how wide the shoe is, and the foot inside it. */
const HEELED = 'M3 8H13Q16 18 24 23L42 31L28 33Q15 30 9 20Z'
const FLAT = 'M3 16H14Q20 22 34 26Q45 28 45 32H3Z'
/** Straps across the foot, for open shoes. */
const HEELED_STRAPS = ['M26 20L35 24.5L33 34L24 32Z', 'M2 8.5H14V11.5H2Z']
const FLAT_STRAPS = ['M23 20L32 23V33H23Z', 'M2 17H15.5V20H2Z']
const fits: Record<Shoe, { x: number; y: number; width: number; foot?: string; straps?: string[] }> = {
  stiletto: { x: 8, y: 14, width: 0.95, foot: HEELED },
  strappy: { x: 8, y: 15, width: 0.95, foot: HEELED, straps: HEELED_STRAPS },
  platform: { x: 8, y: 13, width: 0.8, foot: HEELED },
  maryJane: { x: 8, y: 17, width: 0.8, foot: HEELED },
  wedge: { x: 9, y: 15, width: 0.65, foot: HEELED, straps: HEELED_STRAPS },
  sandal: { x: 8.5, y: 22, width: 0.6, foot: FLAT, straps: FLAT_STRAPS },
  sneaker: { x: 8, y: 24, width: 0.6 },
  boot: { x: 11, y: 24, width: 0.62 },
}

/** Builds shapes into meshes; the last argument is the surface they lie on. */
type Build = (shapes: Shape[], side: 'both' | 'front' | 'back', on?: (x: number, y: number) => number | undefined) => THREE.Group
type Surface = (x: number, y: number) => number | undefined
export type LegAt = (y: number) => { center: number; half: number }

/** Heels lift the figure, so the floor depends on the shoe. */
export const floorBelow = (shoe: Shoe) => 155 - ANKLE.y - (36.5 - fits[shoe].y) * SHOE_SCALE

/** Turns a side-view drawing of a shoe so its toe points forward, and stands it under one ankle. */
export function wearShoe(shapes: Shape[], side: 1 | -1, build: Build, legAt: LegAt, roundOf: (d: string) => Surface) {
  const kind = shapes[0]!.kind as Shoe
  const fit = fits[kind]
  const stand = (piece: THREE.Group, width: number) => {
    piece.scale.set(SHOE_SCALE, SHOE_SCALE, SHOE_SCALE * width)
    piece.rotation.y = -Math.PI / 2
    piece.position.set(side * ANKLE.x, 155 - ANKLE.y + fit.y * SHOE_SCALE, -fit.x * SHOE_SCALE)
    return piece
  }
  const NARROW = 0.75
  const footShape = fit.foot ? roundOf(fit.foot) : undefined
  const overFoot: Surface | undefined = footShape && ((x, y) => {
    const depth = footShape(x, y)
    return depth === undefined ? undefined : depth * NARROW + 0.9
  })
  const shoe = new THREE.Group()
  if (fit.straps) {
    // Drawn from the side, straps are only lines; here they go over the foot.
    const color = shapes.find((shape) => shape.stroke && !shape.fill)?.stroke ?? shapes[0]!.fill!
    shoe.add(stand(build(shapes.filter((shape) => shape.fill), 'both'), fit.width))
    shoe.add(stand(build(fit.straps.map((d) => ({ d, fill: color })), 'both', overFoot), fit.width))
  } else {
    shoe.add(stand(build(shapes, 'both'), kind === 'boot' ? 1 : fit.width))
  }
  if (kind === 'boot') fitShaft(shoe, side, fit, legAt)
  return { shoe, foot: fit.foot && stand(build([{ d: fit.foot, fill: '#cbbfb8' }], 'both'), fit.width * NARROW) }
}

/** The shaft of a boot follows the leg, which gets wider and moves outward toward the thigh. */
function fitShaft(boot: THREE.Group, side: 1 | -1, fit: { y: number; width: number }, legAt: LegAt) {
  const SHAFT_DEPTH = 6.6
  const done = new Set<THREE.BufferGeometry>()
  boot.traverse((object) => {
    if (!(object instanceof THREE.Mesh) || done.has(object.geometry)) return
    done.add(object.geometry)
    const position = object.geometry.getAttribute('position')
    for (let i = 0; i < position.count; i++) {
      const y = -position.getY(i)
      const z = position.getZ(i)
      const { center, half } = legAt(ANKLE.y + (Math.min(y, 14) - fit.y) * SHOE_SCALE)
      const onLeg = ((z / SHAFT_DEPTH) * (half + 2) - side * (center - ANKLE.x)) / SHOE_SCALE
      position.setZ(i, THREE.MathUtils.lerp(onLeg, z * fit.width, THREE.MathUtils.smoothstep(y, 0, 16)))
    }
  })
}

const disc = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`
const wrist = { x: 47.4, y: 133 }

/** A band around the wrist or hand, turned with the arm. */
function band(side: 1 | -1, y: number, radius: number, thickness: number, height: number, material: THREE.Material) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, thickness, 12, 40), material)
  mesh.rotation.x = Math.PI / 2
  mesh.scale.set(1, 0.72, height)
  const arm = new THREE.Group().add(mesh)
  arm.rotation.z = side * 0.11
  arm.position.set(side * (wrist.x + (y - wrist.y) * 0.02), 155 - y, 0)
  return arm
}

/** Puts one accessory where it is worn. `on` is the front of the body with its clothes, `head` the front of the head. */
export function wearAccessory(shapes: Shape[], build: Build, on: (x: number, y: number) => number | undefined, paint: (color: string) => THREE.Material): THREE.Object3D[] {
  const [first, second] = shapes as [Shape, Shape | undefined]
  const color = first.stroke && !first.fill ? first.stroke : first.fill!
  const accent = second?.fill ?? color
  const upright = (piece: THREE.Object3D) => {
    piece.position.y += 155
    return piece
  }
  /** Scales a whole drawing (44 wide) and puts its center line at x, and its top at y. */
  const set = (scale: number, x: number, y: number, z = 0, depth = scale) => {
    const piece = build(shapes, 'both')
    piece.scale.set(scale, scale, depth)
    piece.position.set(x - 22 * scale, 155 - y, z)
    return piece
  }
  /** Hangs from the hand, flat against the leg. */
  const carried = (scale: number, grip: number) => {
    const piece = build(shapes, 'both')
    piece.scale.set(scale, scale, scale * 0.45)
    piece.rotation.y = -Math.PI / 2
    piece.position.set(48, 155 - 138 + grip * scale, -22 * scale)
    return piece
  }

  switch (first.kind as Accessory) {
    case 'necklace':
      return [
        upright(build([{ d: 'M-8 26Q-9 46 0 52Q9 46 8 26', stroke: color, width: 1.2 }, { d: disc(0, 54.5, 2.4), fill: accent }], 'front', on)),
        upright(build([{ d: 'M-8 26Q0 23 8 26', stroke: color, width: 1.2 }], 'back', () => 4)),
      ]
    case 'choker':
      return [
        upright(build([{ d: 'M-7 17Q0 20 7 17', stroke: color, width: 3.6 }, { d: disc(0, 22, 1.8), fill: accent }], 'front', on)),
        upright(build([{ d: 'M-7 17Q0 20 7 17', stroke: color, width: 3.6 }], 'back', on)),
      ]
    case 'earrings':
      return [upright(build([{ d: `${disc(-11.6, 4, 2.2)}${disc(11.6, 4, 2.2)}`, fill: accent }], 'both'))]
    case 'glasses':
    case 'sunglasses': {
      const lens = `${disc(-5.3, -10, 4.2)}${disc(5.3, -10, 4.2)}`
      const arms = 'M-1.2 -11Q0 -12 1.2 -11M-9.4 -11L-12.2 -11.5M9.4 -11L12.2 -11.5'
      return [upright(build(first.kind === 'sunglasses' ? [{ d: lens, fill: color }, { d: arms, stroke: color, width: 1.1 }] : [{ d: lens + arms, stroke: color, width: 1.1 }], 'front', on))]
    }
    case 'cap': return [set(0.92, 0, -39)]
    case 'pillbox': return [set(0.75, 0, -42)]
    case 'chefHat': return [set(1.08, 0, -52)]
    case 'headpiece': return [set(0.6, 0, -31, 3, 0.4)]
    case 'bow': return [set(0.5, 0, -33, 0, 0.5)]
    case 'neckBow': return [set(0.42, 0, 17, 6, 0.3), upright(build([{ d: 'M-7 19Q0 22 7 19', stroke: color, width: 3 }], 'both', on))]
    case 'bracelet': return [band(1, wrist.y - 1, 5, 0.7, 1, paint(color))]
    case 'rings': return [band(1, 138, 3.7, 0.55, 1, paint(color)), band(-1, 138, 3.7, 0.55, 1, paint(color))]
    case 'watch': {
      const strap = band(-1, wrist.y - 1, 4.7, 0.7, 3, paint(color))
      const face = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 1.2, 32), paint(accent))
      face.rotation.z = Math.PI / 2
      face.position.x = -5.4
      return [strap.add(face)]
    }
    case 'handbag': return [carried(0.75, 1)]
    case 'clutch': return [carried(0.7, 4)]
    case 'gloves':
      return [upright(build([1, -1].map((s) => ({ d: `M${s * 39.8} 106H${s * 50.4}L${s * 52.6} 126Q${s * 53.4} 143.5 ${s * 47.4} 143.5Q${s * 42.4} 142 ${s * 42.4} 127Z`, fill: color })), 'both'))]
  }
}
