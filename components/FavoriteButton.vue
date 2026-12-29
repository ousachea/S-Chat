<script setup lang="ts">
import type { LibraryItem } from '~/data/types'

defineProps<{ item: LibraryItem }>()
const { isFavorite, toggleFavorite } = useLibrary()
</script>

<template>
  <button
    type="button"
    class="favorite"
    :aria-pressed="isFavorite(item)"
    :aria-label="`Favorite ${item.name}`"
    @click="toggleFavorite(item)"
  >
    <svg v-for="paint in ['none', 'currentColor']" :key="paint" class="swap" :class="{ away: isFavorite(item) !== (paint !== 'none') }" viewBox="0 0 20 20" width="18" height="18" :fill="paint" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 16.8 3.600 10.500a4 4 0 0 1 5.700-5.700l.7.7.7-.7a4 4 0 0 1 5.700 5.700z" />
    </svg>
  </button>
</template>

<style scoped>
.favorite {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin: -10px -12px -10px 0;
  flex: none;
  border: 0;
  border-radius: 50%;
  background: none;
  color: var(--accent);
  cursor: pointer;
}
.favorite svg { grid-area: 1 / 1; }
@media (hover: hover) {
  .favorite:hover { background: var(--rose); }
}
</style>
