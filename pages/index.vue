<script setup lang="ts">
import { computed } from 'vue'
import { bodyProfile } from '~/data/bodyProfile'
import { chatbotInstructions } from '~/data/chatbotInstructions'
import { expressions } from '~/data/expressions'
import { outfitSketches } from '~/data/outfitSketches'
import { outfitCategories, outfits } from '~/data/outfits'
import { poses } from '~/data/poses'

const { allOutfits, textOf, isFavorite, profileText, bodyText, outfitsText, posesText, expressionsText, instructionsText } = useLibrary()

const sections = [
  { to: '/body', name: 'Body Reference', note: 'Permanent proportions and clothing fit', copy: 'Copy Body Reference', text: bodyText },
  { to: '/outfits', name: 'Outfit Collection', note: `${allOutfits.value.length} outfits`, copy: 'Copy All Outfits', text: outfitsText },
  { to: '/poses', name: 'Pose Library', note: `${poses.length} poses`, copy: 'Copy All Poses', text: posesText },
  { to: '/expressions', name: 'Facial Expressions', note: `${expressions.length} expressions`, copy: 'Copy All Expressions', text: expressionsText },
  { to: '/instructions', name: 'Chatbot Instructions', note: `${chatbotInstructions.length} instructions`, copy: 'Copy All Instructions', text: instructionsText },
]
// The first outfit of each of the first five styles.
const samples = outfitCategories.slice(0, 5).map((category) => outfits.find((outfit) => outfit.category === category)!)
const favorites = computed(() => [...allOutfits.value, ...poses].filter(isFavorite))
</script>

<template>
  <div class="overview">
    <section>
      <h1>Overview</h1>
      <p class="lead">{{ textOf(bodyProfile[0]!) }}</p>
      <CopyButton :text="profileText" label="Copy Complete Character Profile" primary />
      <p class="hint">Includes the body reference, instructions, outfits, poses, and expressions.</p>
    </section>

    <section aria-label="Sections">
      <ul class="list">
        <li v-for="section in sections" :key="section.to">
          <div>
            <h2><NuxtLink :to="section.to">{{ section.name }}</NuxtLink></h2>
            <p>{{ section.note }}</p>
          </div>
          <CopyButton :text="section.text.value" :label="section.copy" />
        </li>
      </ul>
    </section>

    <section class="wide" aria-labelledby="samples">
      <h2 id="samples">From the outfit collection</h2>
      <div class="samples">
        <OutfitCard v-for="outfit in samples" :key="outfit.id" :item="outfit" :colors="outfit.colors" :sketch="outfitSketches[outfit.id]" />
      </div>
    </section>

    <section class="favorites wide">
      <h2>Favorites</h2>
      <p v-if="!favorites.length" class="hint">Nothing saved yet. Use the heart on an outfit or pose to keep it here for quick copying.</p>
      <ul v-else class="list">
        <li v-for="item in favorites" :key="item.id">
          <div>
            <h3>{{ item.name }}</h3>
            <p>{{ item.category }}</p>
          </div>
          <CopyButton :text="formatEntry(item.name, textOf(item))" :name="item.name" />
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.overview { display: grid; gap: 40px 64px; }
.lead { max-width: 46ch; margin: 14px 0 24px; font-family: var(--serif); font-size: 20px; line-height: 1.5; }
.hint, .list p { color: var(--muted); font-size: 15px; }
.hint { max-width: 52ch; margin-top: 12px; }
.list { margin: 0; padding: 0; list-style: none; }
.list li { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 20px; padding: 16px 0; border-bottom: 1px solid var(--line); }
h3 { font-size: 18px; }
.list a { display: inline-flex; align-items: center; min-height: 44px; }
.samples { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(200px, 44%), 1fr)); gap: 16px; margin-top: 16px; }
@media (min-width: 900px) {
  .overview { grid-template-columns: 5fr 6fr; }
  .overview .list li:first-child { padding-top: 6px; }
  .wide { grid-column: 1 / -1; }
}
</style>
