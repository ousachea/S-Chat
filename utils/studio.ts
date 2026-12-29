import * as THREE from 'three'
import { N8AOPostPass } from 'n8ao'
import { BloomEffect, DepthOfFieldEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode, VignetteEffect } from 'postprocessing'

/** The reflections: glowing panels in a dark room, like softboxes around a photo set. */
function reflections(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene()
  room.background = new THREE.Color('#6b6462')
  const shape = new THREE.PlaneGeometry(1, 1)
  const panel = (color: string, brightness: number, size: [number, number], at: [number, number, number]) => {
    const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(brightness), side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(shape, glow)
    mesh.scale.set(...size, 1)
    mesh.position.set(...at)
    mesh.lookAt(0, 0, 0)
    room.add(mesh)
  }
  panel('#fff8f0', 7, [4, 5], [-4, 3, 4])
  panel('#dce8ff', 5, [1.2, 6], [4.5, 2, -3.5])
  panel('#dce8ff', 5, [1.2, 6], [-4.5, 2, -3.5])
  panel('#ffd9b8', 1.2, [6, 4], [1, -4, 2.5])

  const generator = new THREE.PMREMGenerator(renderer)
  const target = generator.fromScene(room, 0.02, 0.1, 100, { size: 512 })
  generator.dispose()
  shape.dispose()
  room.children.forEach((mesh) => ((mesh as THREE.Mesh).material as THREE.Material).dispose())
  return target
}

/** Camera, lights and lens effects of a small photo studio. Renders only when asked to. */
export function createStudio(canvas: HTMLCanvasElement) {
  // The composer smooths edges itself, so the canvas does not have to.
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  // Tone mapping runs as the last effect; doing it here as well would apply it twice.
  renderer.toneMapping = THREE.NoToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(32, 1, 60, 2200)

  scene.background = new THREE.Color('#f3e6e2')
  const environment = reflections(renderer)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.8

  const key = new THREE.DirectionalLight('#fff6ee', 2.2)
  key.position.set(-150, 240, 260)
  const fill = new THREE.DirectionalLight('#eef2ff', 0.5)
  fill.position.set(220, 80, 160)
  const rim = new THREE.DirectionalLight('#e6eeff', 1.8)
  rim.position.set(120, 200, -260)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, { left: -190, right: 190, top: 210, bottom: -210, near: 50, far: 800 })
  key.shadow.bias = -0.0001
  key.shadow.normalBias = 1.6
  key.shadow.radius = 6
  // The lights follow the camera, so every side is lit as well as the front.
  const rig = new THREE.Group().add(key, key.target, fill, fill.target, rim, rim.target)
  scene.add(rig)

  const composer = new EffectComposer(renderer, { multisampling: 4, frameBufferType: THREE.HalfFloatType })
  const occlusion = new N8AOPostPass(scene, camera)
  Object.assign(occlusion.configuration, { aoRadius: 26, distanceFalloff: 1, intensity: 1.6, gammaCorrection: false })
  const focus = new DepthOfFieldEffect(camera, { worldFocusRange: 130, bokehScale: 5 })
  focus.target = new THREE.Vector3(0, 12, 0)
  const lens = new EffectPass(camera, focus)
  lens.enabled = false
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(occlusion)
  composer.addPass(lens)
  composer.addPass(new EffectPass(
    camera,
    new BloomEffect({ luminanceThreshold: 1.1, luminanceSmoothing: 0.2, intensity: 0.25, mipmapBlur: true }),
    new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC }),
    new VignetteEffect({ offset: 0.3, darkness: 0.3 }),
  ))

  const render = () => {
    rig.rotation.y = Math.atan2(camera.position.x, camera.position.z)
    scene.environmentRotation.y = rig.rotation.y
    composer.render()
  }

  return {
    scene,
    camera,
    rig,
    render,
    setBlur(on: boolean) {
      lens.enabled = on
    },
    resize(width: number, height: number) {
      composer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    },
    dispose() {
      environment.dispose()
      key.shadow.map?.dispose()
      composer.dispose()
      renderer.dispose()
      // Browsers cap live WebGL contexts, so release this one now instead of waiting for garbage collection.
      renderer.forceContextLoss()
    },
  }
}
