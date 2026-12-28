<script setup lang="ts">
import { chatbotInstructions } from '~/data/chatbotInstructions'

useHead({ title: 'Chatbot Instructions' })
const { instructionsText } = useLibrary()
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>Chatbot Instructions</h1>
        <p>Rules that tell the chatbot how to use the body, outfit, pose, and expression references.</p>
      </div>
      <CopyButton :text="instructionsText" label="Copy All Instructions" primary />
    </div>
    <div class="reading">
      <section v-for="instruction in chatbotInstructions" :key="instruction.id" :data-id="instruction.id">
        <h2>{{ instruction.name }}</h2>
        <EditableText :item="instruction" />
      </section>
    </div>
  </div>
</template>
