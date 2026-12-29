<script setup lang="ts">
import { computed } from 'vue'
import type { PoseSketch } from '~/data/poseSketches'

const props = defineProps<{ pose: PoseSketch; name: string }>()

const line = (points: [number, number][]) => `M${points.map((point) => point.join(' ')).join('L')}`

/** A limb is drawn as thick rounded lines, narrower toward the end. */
function limb(points: [number, number][], widths: number[]) {
  return points.slice(1).map((point, i) => ({ d: line([points[i]!, point]), width: widths[i]! }))
}

const torso = computed(() => {
  const { shoulders: [top, topHalf], hips: [bottom, bottomHalf] } = props.pose
  const length = Math.hypot(bottom[0] - top[0], bottom[1] - top[1])
  const [across, down] = [(bottom[1] - top[1]) / length, (bottom[0] - top[0]) / length]
  const corner = ([x, y]: [number, number], half: number): [number, number] => [x + across * half, y - down * half]
  return `${line([corner(top, -topHalf + 2), corner(top, topHalf - 2), corner(bottom, bottomHalf - 2), corner(bottom, -bottomHalf + 2)])}Z`
})

const limbs = (side: PoseSketch['near']) => [
  ...(side?.legs ?? []).map((points) => limb(points, [8, 6, 4])),
  ...(side?.arms ?? []).map((points) => limb(points, [5, 4.4])),
]
const far = computed(() => limbs(props.pose.far))
const near = computed(() => limbs(props.pose.near))
const neck = computed(() => line([props.pose.head, props.pose.shoulders[0]]))
const nose = computed(() => (props.pose.facing === 'left' ? -1 : 1))
</script>

<template>
  <svg :viewBox="pose.view ?? '0 0 160 100'" role="img" :aria-label="`Drawing of the pose ${name}`" stroke-linecap="round" stroke-linejoin="round">
    <path class="floor" d="M12 95H148" />
    <path v-for="d in pose.behind" :key="d" class="prop" :d="d" />
    <g v-for="(parts, i) in far" :key="`far-${i}`" class="far">
      <path v-for="part in parts" :key="part.d" class="edge" :d="part.d" :stroke-width="part.width + 1.4" />
      <path v-for="part in parts" :key="part.d" class="skin" :d="part.d" :stroke-width="part.width" />
    </g>
    <path class="edge" :d="neck" stroke-width="5.4" />
    <path class="edge body" :d="torso" stroke-width="5.4" />
    <path class="skin" :d="neck" stroke-width="4" />
    <path class="skin body" :d="torso" stroke-width="4" />
    <path v-if="pose.fromBehind" class="edge" :d="line([pose.shoulders[0], pose.hips[0]])" stroke-width="0.8" />
    <g class="head" :transform="`translate(${pose.head.join(' ')})`">
      <path v-if="pose.facing" :d="`M${nose * 4.6} -2L${nose * 7} 1.4L${nose * 4.4} 2.4`" />
      <ellipse rx="5.4" ry="6.8" />
    </g>
    <path v-for="d in pose.inFront" :key="d" class="prop" :d="d" />
    <g v-for="(parts, i) in near" :key="`near-${i}`">
      <path v-for="part in parts" :key="part.d" class="edge" :d="part.d" :stroke-width="part.width + 1.4" />
      <path v-for="part in parts" :key="part.d" class="skin" :d="part.d" :stroke-width="part.width" />
    </g>
  </svg>
</template>

<style scoped>
svg { display: block; width: 100%; height: 100%; }
path { fill: none; }
.floor { stroke: #5b474b; stroke-width: 0.6; opacity: 0.4; }
.prop { fill: #e4cfca; stroke: #8f767a; stroke-width: 0.7; }
.edge { stroke: #5b474b; }
.skin { stroke: #fffdf8; }
.edge.body { fill: #5b474b; }
.skin.body { fill: #fffdf8; }
.far .skin { stroke: #dccdc6; }
.head path, .head ellipse { fill: #fffdf8; stroke: #5b474b; stroke-width: 0.7; }
</style>
