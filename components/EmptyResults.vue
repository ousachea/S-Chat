<script setup lang="ts">
defineProps<{ noun: string; favoritesOnly: boolean }>()
defineEmits<{ reset: [] }>()
</script>

<template>
  <div class="empty">
    <p v-if="favoritesOnly">No favorite {{ noun }} match. Mark {{ noun }} with the heart on their cards to see them here.</p>
    <p v-else>No {{ noun }} match this search. Try a different word or category.</p>
    <button type="button" class="button" @click="$emit('reset')">Clear search and filters</button>
  </div>
</template>

<style scoped>
.empty { padding: 48px 0; }
.empty .button { margin-top: 16px; }
</style>
