<script setup lang="ts">
import type { Filters } from '~/utils/collection'

defineProps<{
  noun: string
  shown: number
  total: number
  categories?: string[]
  /** When each category has its own page, returns its address; the chips become links. */
  linkFor?: (category: string) => string
  /** Hide the favorites controls for collections that cannot be favorited. */
  noFavorites?: boolean
}>()
const filters = defineModel<Filters>({ required: true })
</script>

<template>
  <div class="toolbar" role="search">
    <div class="row">
      <input
        v-model="filters.query"
        type="search"
        :placeholder="`Search ${noun} by name or description`"
        :aria-label="`Search ${noun}`"
      >
      <label class="sort">
        Sort
        <select v-model="filters.sort">
          <option value="original">Original order</option>
          <option value="alphabetical">Alphabetical</option>
          <option v-if="!noFavorites" value="favorites">Favorites first</option>
        </select>
      </label>
    </div>
    <div v-if="categories" class="row chips">
      <template v-if="linkFor">
        <NuxtLink v-for="category in ['', ...categories]" :key="category" :to="linkFor(category)" class="chip">{{ category || 'All' }}</NuxtLink>
      </template>
      <button v-if="!linkFor" type="button" class="chip" :aria-pressed="!filters.category" @click="filters.category = ''">All</button>
      <button
        v-for="category in linkFor ? [] : categories"
        :key="category"
        type="button"
        class="chip"
        :aria-pressed="filters.category === category"
        @click="filters.category = category"
      >
        {{ category }}
      </button>
      <label class="only"><input v-model="filters.favoritesOnly" type="checkbox"> Favorites only</label>
    </div>
    <p class="count" role="status">{{ shown === total ? `${total} ${noun}` : `${shown} of ${total} ${noun}` }}</p>
  </div>
</template>

<style scoped>
.toolbar { margin-bottom: 20px; }
.row { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; }
.chips { margin-top: 12px; }
input[type='search'], select {
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--control);
  border-radius: 6px;
  background: var(--surface);
  color: inherit;
  font: inherit;
  font-size: 16px;
}
input[type='search'] { flex: 1 1 260px; min-width: 0; }
input::placeholder { color: var(--muted); opacity: 1; }
.sort { display: flex; align-items: center; gap: 8px; color: var(--muted); }
.sort select { color: var(--ink); }
.chip {
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--control);
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}
.chip:hover { background: var(--rose); }
.chip[aria-pressed='true'], .chip[aria-current='page'] { border-color: var(--accent); background: var(--rose); color: var(--accent); font-weight: 600; }
.only { display: flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; }
.only input { width: 18px; height: 18px; accent-color: var(--accent); }
.count { margin-top: 12px; color: var(--muted); font-size: 14px; }
</style>
