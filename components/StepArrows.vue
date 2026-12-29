<script setup lang="ts">
defineProps<{ steps: { label: string; outfit?: { id: string; name: string } }[] }>()
</script>

<template>
  <!-- The labelled links at the top of the page serve keyboards and screen readers. -->
  <div aria-hidden="true">
    <template v-for="step in steps" :key="step.label">
      <NuxtLink v-if="step.outfit" class="arrow" :class="step.label.toLowerCase()" :to="`/outfit/${step.outfit.id}`" :title="`${step.label}: ${step.outfit.name}`" tabindex="-1" replace>
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path :d="step.label === 'Next' ? 'm8 4 6 6-6 6' : 'm12 4-6 6 6 6'" />
        </svg>
      </NuxtLink>
    </template>
  </div>
</template>

<style scoped>
.arrow { position: absolute; top: calc(50% - 24px); display: grid; place-items: center; width: 48px; height: 48px; border: 1px solid var(--control); border-radius: 50%; background: var(--surface); color: var(--accent); transition: background-color var(--fast), scale var(--fast) var(--ease-out); }
.arrow:active { scale: 0.94; }
.previous { left: 12px; }
.next { right: 12px; }
@media (hover: hover) {
  .arrow:hover { background: var(--rose); }
}
</style>
