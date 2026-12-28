import * as THREE from 'three'

type Weave = 'cloth' | 'twill' | 'knit' | 'grain' | 'sequin'
interface Finish extends THREE.MeshPhysicalMaterialParameters { weave?: Weave; relief?: number }

/** Woven cloth: matte, with a faint fuzz of light where it turns away. */
const soft: Finish = { roughness: 0.85, sheen: 0.65, sheenRoughness: 0.75 }

/** First match wins, so shinier and more specific fabrics come first. */
const finishes: [RegExp, Finish][] = [
  [/latex|vinyl|wet-look/, { roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12 }],
  [/sequin|chainmail|bead/, { roughness: 0.32, metalness: 0.55, weave: 'sequin', relief: 2.5 }],
  [/metallic|foil|lame|liquid/, { roughness: 0.3, metalness: 0.6 }],
  [/leather/, { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4, weave: 'grain', relief: 1 }],
  [/velvet/, { roughness: 0.95, sheen: 1, sheenRoughness: 0.35 }],
  [/satin|silk/, { roughness: 0.36, sheen: 0.6, sheenRoughness: 0.3 }],
  [/denim|twill|canvas|drill|gabardine/, { ...soft, weave: 'twill', relief: 2 }],
  [/knit|wool|boucle|fleece|crochet|ribbed/, { ...soft, weave: 'knit', relief: 2.2 }],
  [/swim|compression|stretch|jersey|neoprene|nylon/, { roughness: 0.58, sheen: 0.3, weave: 'cloth', relief: 0.5 }],
]
const plain: Finish = { ...soft, weave: 'cloth', relief: 1.1 }
const metal: Finish = { roughness: 0.24, metalness: 0.95 }
const polished: Finish = { roughness: 0.36, clearcoat: 0.5, clearcoatRoughness: 0.25 }
const metalColors = ['#c5a052', '#9fa2a8', '#bfc1c5', '#c98f7c']

export const finishOf = (fabric: string): Finish => finishes.find(([pattern]) => pattern.test(fabric))?.[1] ?? plain
export const accessoryFinish = (color: string): Finish => (metalColors.includes(color.toLowerCase()) ? metal : polished)

/** Height maps for the thread or grain, drawn once per scene. Tile sizes are in drawing units. */
const weaves: Record<Weave, { tile: number; draw: (pen: CanvasRenderingContext2D) => void }> = {
  cloth: {
    tile: 5,
    draw(pen) {
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        pen.fillStyle = (x + y) % 2 ? '#a8a8a8' : '#666'
        pen.fillRect(x * 16, y * 16, 15, 15)
      }
    },
  },
  twill: {
    tile: 5,
    draw(pen) {
      pen.strokeStyle = '#b4b4b4'
      pen.lineWidth = 9
      for (let x = -128; x < 256; x += 16) {
        pen.beginPath()
        pen.moveTo(x, 128)
        pen.lineTo(x + 128, 0)
        pen.stroke()
      }
    },
  },
  knit: {
    tile: 7,
    draw(pen) {
      pen.strokeStyle = '#c4c4c4'
      pen.lineWidth = 8
      for (let x = 0; x < 128; x += 32) for (let y = -16; y < 144; y += 16) {
        pen.beginPath()
        pen.moveTo(x + 3, y)
        pen.lineTo(x + 16, y + 13)
        pen.lineTo(x + 29, y)
        pen.stroke()
      }
    },
  },
  grain: {
    tile: 16,
    draw(pen) {
      for (let i = 0; i < 260; i++) {
        // A fixed scatter keeps the leather identical on every open.
        const [x, y] = [(i * 73.7) % 128, (i * i * 13.3) % 128]
        pen.fillStyle = i % 2 ? '#949494' : '#6c6c6c'
        pen.beginPath()
        pen.arc(x, y, 3 + (i % 5), 0, 7)
        pen.fill()
      }
    },
  },
  sequin: {
    tile: 6,
    draw(pen) {
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
        const [cx, cy] = [x * 32 + (y % 2) * 16, y * 32]
        const shine = pen.createRadialGradient(cx - 4, cy - 4, 1, cx, cy, 15)
        shine.addColorStop(0, '#fff')
        shine.addColorStop(1, '#444')
        pen.fillStyle = shine
        pen.beginPath()
        pen.arc(cx, cy, 14, 0, 7)
        pen.fill()
      }
    },
  },
}

export function createFabrics() {
  const reliefs = new Map<Weave, THREE.Texture>()

  function relief(weave: Weave) {
    const known = reliefs.get(weave)
    if (known) return known
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const pen = canvas.getContext('2d')!
    pen.fillStyle = '#808080'
    pen.fillRect(0, 0, 128, 128)
    weaves[weave].draw(pen)
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    texture.repeat.setScalar(1 / weaves[weave].tile)
    texture.anisotropy = 16
    reliefs.set(weave, texture)
    return texture
  }

  return {
    material(color: string, { weave, relief: height, ...finish }: Finish, extra: THREE.MeshPhysicalMaterialParameters) {
      return new THREE.MeshPhysicalMaterial({
        color,
        ...(finish.sheen && { sheenColor: new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.2) }),
        ...(weave && { bumpMap: relief(weave), bumpScale: height }),
        ...finish,
        ...extra,
      })
    },
    dispose: () => reliefs.forEach((texture) => texture.dispose()),
  }
}
