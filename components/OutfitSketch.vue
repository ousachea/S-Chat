<script setup lang="ts">
import { computed } from 'vue'
import type { Sketch } from '~/data/outfitSketches'
import { fabrics, type Shape } from '~/utils/sketch'

const props = defineProps<{ sketch: Sketch; id: string; name: string }>()

const groups = computed<{ at: string; shapes: Shape[] }[]>(() => [
  { at: 'translate(92 2)', shapes: props.sketch.garment },
  ...props.sketch.extras.map((shapes, i) => ({ at: `translate(180 ${22 + i * 52})`, shapes })),
  { at: 'translate(184 238)', shapes: props.sketch.shoes },
  { at: 'translate(176 252)', shapes: props.sketch.shoes },
])
</script>

<template>
  <svg viewBox="0 0 240 300" role="img" :aria-label="`Drawing of the clothes in ${name}`">
    <defs>
      <pattern v-for="(fabric, key) in fabrics" :id="`${id}-${key}`" :key="key" :width="fabric.size" :height="fabric.size" patternUnits="userSpaceOnUse">
        <path v-for="mark in fabric.marks" :key="mark.d" :d="mark.d" :fill="mark.fill ?? 'none'" :stroke="mark.stroke" :stroke-width="mark.width" stroke-linecap="round" />
      </pattern>
    </defs>
    <g v-for="(group, i) in groups" :key="i" :transform="group.at">
      <template v-for="(shape, k) in group.shapes" :key="k">
        <path
          :d="shape.d"
          :fill="shape.fill ?? 'none'"
          :stroke="shape.stroke ?? (shape.fill ? '#5b474b' : 'none')"
          :stroke-width="shape.width ?? 0.7"
          :opacity="shape.opacity"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
        <path v-if="shape.texture" :d="shape.d" :fill="`url(#${id}-${shape.texture})`" />
      </template>
    </g>
  </svg>
</template>

<style scoped>
svg { display: block; width: 100%; height: 100%; padding: 12px; }
</style>
