<script setup lang="ts">
import { bodyProfile } from '~/data/bodyProfile'

useHead({ title: 'Body Reference' })
const { bodyText } = useLibrary()
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>Body Reference</h1>
        <p>Permanent character profile. It stays the same whichever outfit she wears.</p>
      </div>
      <CopyButton :text="bodyText" label="Copy Body Reference" primary />
    </div>
    <div class="reading">
      <section v-for="part in bodyProfile" :key="part.id" :data-id="part.id">
        <h2>{{ part.name }}</h2>
        <EditableText :item="part" />
      </section>
    </div>
  </div>
</template>
