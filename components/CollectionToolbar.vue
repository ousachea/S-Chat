<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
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
const chips = ref<HTMLElement>()
const status = ref<HTMLElement>()

function revealActiveChip() {
  const row = chips.value
  const chip = row?.querySelector<HTMLElement>('[aria-current="page"], [aria-pressed="true"]')
  if (row && chip) row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2
}
onMounted(revealActiveChip)
watch(filters, () => {
  revealActiveChip()
  // The bar stays in view, so after a change far down the page, go back to the first result.
  if (status.value && status.value.getBoundingClientRect().top < 0) status.value.scrollIntoView()
}, { deep: true, flush: 'post' })
</script>

<template>
  <div class="toolbar" role="search">
    <div class="row">
      <input
        v-model="filters.query"
        type="search"
        enterkeyhint="search"
        :placeholder="`Search ${noun}`"
        :aria-label="`Search ${noun}`"
        @keydown.enter="($event.target as HTMLElement).blur()"
      >
      <label class="sort">
        <span>Sort</span>
        <select v-model="filters.sort">
          <option value="original">Original order</option>
          <option value="alphabetical">Alphabetical</option>
          <option v-if="!noFavorites" value="favorites">Favorites first</option>
        </select>
      </label>
    </div>
    <div v-if="categories" ref="chips" class="row chips">
      <template v-if="linkFor">
        <NuxtLink v-for="category in ['', ...categories]" :key="category" :to="linkFor(category)" class="chip"><CategoryIcon :category="category" /><span :data-label="category || 'All'">{{ category || 'All' }}</span></NuxtLink>
      </template>
      <button v-if="!linkFor" type="button" class="chip" :aria-pressed="!filters.category" @click="filters.category = ''"><span data-label="All">All</span></button>
      <button
        v-for="category in linkFor ? [] : categories"
        :key="category"
        type="button"
        class="chip"
        :aria-pressed="filters.category === category"
        @click="filters.category = category"
      >
        <CategoryIcon :category="category" />
        <span :data-label="category">{{ category }}</span>
      </button>
    </div>
  </div>
  <div ref="status" class="row status">
    <p role="status">{{ shown === total ? `${total} ${noun}` : `${shown} of ${total} ${noun}` }}</p>
    <label v-if="!noFavorites" class="only"><input v-model="filters.favoritesOnly" type="checkbox"> Favorites only</label>
  </div>
</template>

<style scoped>
.toolbar { margin-inline: calc(-1 * var(--gutter)); padding: 12px var(--gutter); border-bottom: 1px solid var(--line); background: var(--page); }
@media (min-height: 500px) {
  .toolbar { position: sticky; top: var(--nav-height); z-index: 1; }
}
.row { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; }
.chips { gap: 8px; margin-top: 12px; }
input[type='search'], select {
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid var(--control);
  border-radius: var(--radius);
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
  padding: 0 11px;
  border: 1px solid var(--control);
  border-radius: var(--radius);
  background: none;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  text-decoration: none;
  transition: background-color var(--fast), border-color var(--fast), color var(--fast), scale var(--fast) var(--ease-out);
}
.chip svg { width: 18px; height: 18px; }
.chip span { display: inline-flex; flex-direction: column; }
.chip span::after { content: attr(data-label); height: 0; overflow: hidden; visibility: hidden; font-weight: 600; }
@media (hover: hover) {
  .chip:hover { background: var(--rose); }
}
.chip[aria-pressed='true'], .chip[aria-current='page'] { border-color: var(--accent); background: var(--rose); color: var(--accent); font-weight: 600; }
.only { display: flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; }
.only input { width: 18px; height: 18px; accent-color: var(--accent); }
.status { justify-content: space-between; margin: 8px 0 12px; scroll-margin-top: 200px; color: var(--muted); font-size: 14px; font-variant-numeric: tabular-nums; }
@media (max-width: 599px) {
  .toolbar > .row { flex-wrap: nowrap; }
  input[type='search'] { flex-basis: 0; }
  .sort span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .sort select { width: 154px; }
  /* One row to swipe, running to the edges of the screen. */
  .chips { position: relative; margin-inline: calc(-1 * var(--gutter)); padding: 3px var(--gutter); overflow-x: auto; scrollbar-width: none; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scroll-padding-inline: var(--gutter); mask-image: linear-gradient(to right, transparent, black var(--gutter) calc(100% - 28px), transparent); }
  .chip { flex: none; scroll-snap-align: start; min-height: 44px; }
}
</style>
