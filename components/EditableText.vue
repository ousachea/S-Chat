<script setup lang="ts">
import { nextTick, ref } from 'vue'
const props = defineProps<{ item: { id: string; name: string; description: string }; primary?: boolean }>()
const { textOf, isEdited, saveEdit, resetEdit } = useLibrary()

const editing = ref(false)
const draft = ref('')
const field = ref<HTMLTextAreaElement>()
const editButton = ref<HTMLButtonElement>()

async function start() {
  draft.value = textOf(props.item)
  editing.value = true
  await nextTick()
  field.value?.focus()
}

async function close() {
  editing.value = false
  await nextTick()
  editButton.value?.focus()
}

function save() {
  const text = draft.value.trim()
  const saved = !text || text === props.item.description ? resetEdit(props.item.id) : saveEdit(props.item.id, text)
  if (saved) close()
}
</script>

<template>
  <form v-if="editing" class="editor" @submit.prevent="save" @keydown.esc="close">
    <textarea ref="field" v-model="draft" rows="9" :aria-label="`Description of ${item.name}`" />
    <div class="actions">
      <button type="submit" class="button primary">Save</button>
      <button type="button" class="button" @click="close">Cancel</button>
    </div>
  </form>
  <div v-else>
    <p class="description">{{ textOf(item) }}</p>
    <div class="actions">
      <CopyButton :text="formatEntry(item.name, textOf(item))" :name="item.name" :primary="primary" />
      <button ref="editButton" type="button" class="button" :aria-label="`Edit ${item.name}`" @click="start">Edit</button>
      <button
        v-if="isEdited(item.id)"
        type="button"
        class="button"
        :aria-label="`Restore original ${item.name}`"
        @click="resetEdit(item.id)"
      >
        Restore original
      </button>
    </div>
  </div>
</template>

<style scoped>
.description { white-space: pre-line; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
textarea {
  display: block;
  width: 100%;
  padding: 12px;
  border: 1px solid var(--control);
  border-radius: var(--radius);
  background: var(--page);
  color: inherit;
  font: inherit;
  font-size: 16px;
  resize: vertical;
}
</style>
