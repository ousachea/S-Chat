<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { OutfitBack } from '~/data/outfitBacks'
import type { Sketch } from '~/data/outfitSketches'
import type { Outfit } from '~/data/types'
import type { createOutfitScene, Figure } from '~/utils/outfitScene'

const props = defineProps<{ outfit: Outfit; sketch: Sketch; back: OutfitBack }>()

const views = [
  { label: 'Front', angle: 0 },
  { label: 'Side', angle: 90 },
  { label: 'Back', angle: 180 },
]
const canvas = ref<HTMLCanvasElement>()
const failed = ref(false)
const ready = ref(false)
const figure = ref<Figure>('outline')
const blur = ref(false)
let scene: ReturnType<typeof createOutfitScene> | undefined

let gone = false

onMounted(async () => {
  try {
    // Building the model holds up the page for a moment, so let the drawing finish arriving first.
    const [{ createOutfitScene }] = await Promise.all([import('~/utils/outfitScene'), new Promise((resolve) => setTimeout(resolve, 350))])
    if (gone) return
    scene = createOutfitScene(canvas.value!, props.sketch, props.back, props.outfit.materials)
    ready.value = true
  } catch (error) {
    if (gone) return
    console.warn('3D view unavailable', error)
    failed.value = true
  }
})
watch(figure, (mode) => scene?.showFigure(mode))
watch(blur, (on) => scene?.setBlur(on))
onBeforeUnmount(() => {
  gone = true
  scene?.dispose()
})
</script>

<template>
  <section aria-label="3D view">
    <div class="stage">
      <OutfitSketch v-if="!ready" :id="outfit.id" class="drawing" :sketch="sketch" :name="outfit.name" />
      <canvas v-if="!failed" ref="canvas" :class="{ ready }" role="img" :aria-label="`3D view of the clothes in ${outfit.name}`" />
      <slot />
    </div>
    <p v-if="failed" class="note">This browser could not start the 3D view, so this is the drawing. Turn on hardware acceleration or try another browser.</p>
    <template v-else>
      <fieldset class="views" :disabled="!ready" aria-label="3D view controls">
        <button v-for="view in views" :key="view.label" type="button" class="button" @click="scene?.turnTo(view.angle)">{{ view.label }}</button>
        <label class="toggle">Figure
          <select v-model="figure">
            <option value="outline">Outline</option>
            <option value="none">None</option>
          </select>
        </label>
        <label class="toggle"><input v-model="blur" type="checkbox"> Depth of field</label>
      </fieldset>
      <p class="note" role="status">{{ ready ? 'Drag sideways to turn. To zoom, pinch, or hold Ctrl and scroll.' : 'Preparing the 3D view…' }}</p>
    </template>
  </section>
</template>

<style scoped>
.stage { position: relative; overflow: hidden; height: clamp(320px, 100dvh - 250px, 720px); border-radius: var(--radius-large); background: var(--rose); view-transition-name: outfit; }
.drawing { position: absolute; inset: 0; width: 100%; height: 100%; }
canvas { position: relative; display: block; width: 100%; height: 100%; clip-path: inset(0 0 100% 0); cursor: grab; }
/* The finished model is uncovered from the top down. */
canvas.ready { clip-path: inset(0); transition: clip-path 480ms cubic-bezier(0.6, 0, 0.2, 1); }
canvas:active { cursor: grabbing; }
.views { min-width: 0; padding: 0; border: 0; margin: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; transition: opacity var(--fast); }
.views:disabled { opacity: 0.5; }
.views:disabled button { opacity: 1; }
.toggle { display: flex; align-items: center; gap: 8px; min-height: 44px; margin-right: 8px; cursor: pointer; }
.toggle input { width: 18px; height: 18px; accent-color: var(--accent); }
.toggle select { min-height: 44px; padding: 0 10px; border: 1px solid var(--control); border-radius: var(--radius); background: var(--surface); color: var(--ink); font: inherit; }
.note { margin-top: 8px; color: var(--muted); font-size: 14px; }
@media (max-width: 599px) {
  .stage { height: min(440px, 60dvh); }
}
</style>
