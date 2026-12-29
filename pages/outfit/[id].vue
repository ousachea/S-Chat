<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { outfitBacks } from '~/data/outfitBacks'
import { outfitSketches } from '~/data/outfitSketches'
import { outfits } from '~/data/outfits'

const id = useRoute().params.id as string
const { allOutfits, isCustom, deleteOutfit } = useLibrary()
const { enabled: photosEnabled, photoOf, removePhoto } = usePhotos()
const { filters, results } = useCollection(allOutfits, 'outfits')

// Tells the list which card's picture to move to and from.
useState('moving-outfit').value = id

const item = computed(() => allOutfits.value.find((outfit) => outfit.id === id))
// Outfits added in the app have a description but no garment breakdown or 3D view.
const details = outfits.find((outfit) => outfit.id === id)
useHead({ title: () => item.value?.name ?? 'Outfit not found' })

const photo = computed(() => photoOf(id))
const showPhoto = ref(true)
watch(photo, () => { showPhoto.value = true })

// Previous and Next follow the list the visitor came from.
const list = computed(() => (results.value.some((outfit) => outfit.id === id) ? results.value : allOutfits.value))
const position = computed(() => list.value.findIndex((outfit) => outfit.id === id))
const steps = computed(() => [
  { label: 'Previous', outfit: list.value[position.value - 1] },
  { label: 'Next', outfit: list.value[position.value + 1] },
])
const listPath = computed(() => `/outfits${filters.value.category ? `/${slugify(filters.value.category)}` : ''}`)

function stepByKey(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || (event.target as HTMLElement).closest('input, select, textarea')) return
  const next = { ArrowLeft: steps.value[0], ArrowRight: steps.value[1] }[event.key]?.outfit
  if (next) navigateTo(`/outfit/${next.id}`, { replace: true })
}
onMounted(() => window.addEventListener('keydown', stepByKey))
onBeforeUnmount(() => window.removeEventListener('keydown', stepByKey))

async function remove() {
  if (!window.confirm(`Delete “${item.value!.name}”? This cannot be undone.`)) return
  if (photo.value && !(await removePhoto(id))) return
  if (deleteOutfit(id)) await navigateTo(listPath.value)
}
</script>

<template>
  <div v-if="item">
    <div class="bar">
      <NuxtLink :to="{ path: listPath, hash: `#${id}` }">Back to {{ filters.category || 'all outfits' }}</NuxtLink>
      <nav aria-label="Outfits">
        <span class="count">{{ position + 1 }} of {{ list.length }}</span>
        <template v-for="step in steps" :key="step.label">
          <NuxtLink v-if="step.outfit" class="button" :to="`/outfit/${step.outfit.id}`" :aria-label="`${step.label}: ${step.outfit.name}`" replace>{{ step.label }}</NuxtLink>
          <span v-else class="button off" aria-hidden="true">{{ step.label }}</span>
        </template>
      </nav>
    </div>
    <article :data-id="id">
      <header>
         <div>
            <p class="meta">No. {{ item.number }}, {{ item.category }}</p>
            <h1>{{ item.name }}</h1>
          </div>
          <FavoriteButton :item="item" />
        </header>
      <div class="visual">
        <div>
          <div v-if="photo && showPhoto" class="photo">
            <img :src="photo" :alt="`Photo of ${item.name}`" @error="showPhoto = false">
            <StepArrows :steps="steps" />
          </div>
          <OutfitViewer v-else-if="details" :outfit="details" :sketch="outfitSketches[id]!" :back="outfitBacks[id]!">
            <StepArrows :steps="steps" />
          </OutfitViewer>
          <div v-else class="picture">
            <ItemImage :id="id" :src="item.image" :name="item.name" :number="item.number" :colors="[]" />
            <StepArrows :steps="steps" />
          </div>
          <div v-if="photosEnabled" class="photo-actions">
            <button v-if="photo && details" type="button" class="button" @click="showPhoto = !showPhoto">{{ showPhoto ? 'Show 3D view' : 'Show photo' }}</button>
            <PhotoUpload :id="id" :name="item.name" />
          </div>
        </div>
      </div>
      <div class="text">
        <EditableText :item="item" primary />
        <OutfitDetails v-if="details" :outfit="details" />
        <button v-if="isCustom(id)" type="button" class="button delete" @click="remove">Delete outfit</button>
      </div>
    </article>
  </div>
  <div v-else>
    <h1>Outfit not found</h1>
    <p class="missing">It may have been deleted, or added in a different browser. Added outfits are only saved in the browser where you made them.</p>
    <NuxtLink to="/outfits">See all outfits</NuxtLink>
  </div>
</template>

<style scoped>
.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; margin-bottom: 20px; }
.bar > a { padding: 10px 0; }
.bar nav { display: flex; align-items: center; gap: 8px; }
.count { margin-right: 4px; color: var(--muted); font-size: 14px; font-variant-numeric: tabular-nums; }
.bar .button { text-decoration: none; }
.off { opacity: 0.4; pointer-events: none; }
article { display: grid; gap: 20px 48px; }
header { display: flex; align-items: start; justify-content: space-between; gap: 12px; }
.meta { color: var(--muted); font-size: 14px; font-variant-numeric: tabular-nums; }
.visual, .text { min-width: 0; }
/* The words settle in just after the picture. */
.text { animation: settle 260ms 90ms var(--ease-out) backwards; }
@keyframes settle {
  from { opacity: 0; translate: 0 8px; }
}
.picture { position: relative; view-transition-name: outfit; max-width: 480px; border: 1px solid var(--line); border-radius: var(--radius-large); overflow: hidden; }
/* The whole photo is shown, without cropping. */
.photo { position: relative; overflow: hidden; height: clamp(320px, 100dvh - 250px, 720px); border-radius: var(--radius-large); background: var(--rose); view-transition-name: outfit; }
.photo img { display: block; width: 100%; height: 100%; object-fit: contain; }
.photo-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.delete { margin-top: 24px; }
.missing { max-width: 60ch; margin: 12px 0 20px; }
@media (max-width: 479px) {
  .count { display: none; }
}
@media (max-width: 599px) {
  .photo { height: min(440px, 60dvh); }
}
@media (min-width: 900px) {
  article { grid-template-columns: 7fr 5fr; grid-template-rows: auto 1fr; }
  .visual { grid-area: 1 / 1 / 3 / 2; }
  /* Keep the 3D view in sight while reading the details. */
  .visual > * { position: sticky; top: 72px; }
}
</style>
