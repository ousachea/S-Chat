<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { describeBack, sideLabels, type OutfitBack } from '~/data/outfitBacks'
import type { Sketch } from '~/data/outfitSketches'
import type { Outfit } from '~/data/types'
import { createOutfitScene, type Figure } from '~/utils/outfitScene'
import { lighting, type Lighting } from '~/utils/studio'

const props = defineProps<{ outfit: Outfit; sketch: Sketch; back: OutfitBack }>()
defineEmits<{ close: [] }>()

const views = [
  { label: 'Front', angle: 0, detail: `${props.outfit.neckline}. ${props.outfit.bottoms}.` },
  { label: 'Side', angle: 90, detail: `${sideLabels[props.back.side]}.` },
  { label: 'Back', angle: 180, detail: `${describeBack(props.back)}.` },
]
const dialog = ref<HTMLDialogElement>()
const canvas = ref<HTMLCanvasElement>()
const failed = ref(false)
const figure = ref<Figure>('outline')
const light = ref<Lighting>('soft')
const blur = ref(false)
let scene: ReturnType<typeof createOutfitScene> | undefined

onMounted(() => {
  dialog.value!.showModal()
  try {
    scene = createOutfitScene(canvas.value!, props.sketch, props.back, props.outfit.materials)
  } catch (error) {
    console.warn('3D view unavailable', error)
    failed.value = true
  }
})
watch(figure, (mode) => scene?.showFigure(mode))
watch(light, (name) => scene?.setLighting(name))
watch(blur, (on) => scene?.setBlur(on))
onBeforeUnmount(() => scene?.dispose())
</script>

<template>
  <dialog ref="dialog" aria-labelledby="viewer-title" @close="$emit('close')">
    <div class="head">
      <h2 id="viewer-title">{{ outfit.name }}</h2>
      <button type="button" class="button" @click="dialog?.close()">Close</button>
    </div>
    <p v-if="failed" class="note">This browser could not start the 3D view. Turn on hardware acceleration or try another browser.</p>
    <template v-else>
      <canvas ref="canvas" role="img" :aria-label="`3D view of the clothes in ${outfit.name}`" />
      <div class="views">
        <button v-for="view in views" :key="view.label" type="button" class="button" @click="scene?.turnTo(view.angle)">{{ view.label }}</button>
        <label class="toggle">Figure
          <select v-model="figure">
            <option value="outline">Outline</option>
            <option value="solid">Mannequin</option>
            <option value="none">None</option>
          </select>
        </label>
        <label class="toggle">Studio lighting
          <select v-model="light">
            <option v-for="(preset, name) in lighting" :key="name" :value="name">{{ preset.label }}</option>
          </select>
        </label>
        <label class="toggle"><input v-model="blur" type="checkbox"> Depth of field</label>
        <p class="note">Drag to turn, scroll or pinch to zoom.</p>
      </div>
      <dl>
        <div v-for="view in views" :key="view.label">
          <dt>{{ view.label }}</dt>
          <dd>{{ view.detail }}</dd>
        </div>
      </dl>
    </template>
  </dialog>
</template>

<style scoped>
dialog { width: min(860px, calc(100vw - 24px)); max-height: calc(100dvh - 24px); padding: 20px; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); color: var(--ink); }
dialog::backdrop { background: rgb(43 32 35 / 0.5); }
.head { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 14px; }
canvas { display: block; background: #f3e6e2; width: 100%; height: min(620px, max(300px, calc(100dvh - 380px))); border-radius: 6px; cursor: grab; touch-action: none; }
canvas:active { cursor: grabbing; }
.views { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; }
.toggle { display: flex; align-items: center; gap: 8px; min-height: 44px; margin-inline: 8px; cursor: pointer; }
.toggle input { width: 18px; height: 18px; accent-color: var(--accent); }
.toggle select { min-height: 44px; padding: 0 10px; border: 1px solid var(--line); border-radius: 6px; background: var(--surface); color: var(--ink); font: inherit; }
dl { margin: 12px 0 0; font-size: 14px; line-height: 1.45; }
dl > div { display: grid; grid-template-columns: 52px 1fr; gap: 12px; padding: 5px 0; border-top: 1px solid var(--line); }
dt { color: var(--muted); }
dd { margin: 0; }
.note { color: var(--muted); font-size: 14px; }
</style>
