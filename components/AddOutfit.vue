<script setup lang="ts">
import { ref } from 'vue'
import { outfitCategories } from '~/data/outfits'

const emit = defineEmits<{ added: [id: string] }>()
const { addOutfit } = useLibrary()
const { show } = useToast()

const blank = () => ({ name: '', category: outfitCategories[0]!, description: '', image: '' })
const dialog = ref<HTMLDialogElement>()
const form = ref(blank())
const error = ref('')

function save() {
  const name = form.value.name.trim()
  const description = form.value.description.trim()
  if (!name || !description) {
    error.value = 'Enter a name and a description.'
    return
  }
  const id = `custom-${Date.now()}`
  // On failure useLibrary shows the reason, and the form stays open with the text intact.
  if (!addOutfit({ id, name, description, category: form.value.category, image: form.value.image.trim() })) return
  form.value = blank()
  error.value = ''
  dialog.value?.close()
  show('Outfit added')
  emit('added', id)
}
</script>

<template>
  <button type="button" class="button primary" @click="dialog?.showModal()">Add outfit</button>
  <dialog ref="dialog" aria-labelledby="add-outfit-title">
    <form @submit.prevent="save">
      <h2 id="add-outfit-title">Add outfit</h2>
      <label>Name <input v-model="form.name" type="text" enterkeyhint="next" required maxlength="80"></label>
      <label>
        Category
        <select v-model="form.category">
          <option v-for="category in outfitCategories" :key="category">{{ category }}</option>
        </select>
      </label>
      <label>Description <textarea v-model="form.description" required rows="8" /></label>
      <label>Image URL (optional) <input v-model="form.image" type="text" inputmode="url" enterkeyhint="done" placeholder="https:// or /images/file.jpg"></label>
      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <div class="actions">
        <button type="submit" class="button primary">Save outfit</button>
        <button type="button" class="button" @click="dialog?.close()">Cancel</button>
      </div>
    </form>
  </dialog>
</template>

<style scoped>
dialog { width: min(560px, calc(100vw - 32px)); padding: 24px; border: 1px solid var(--line); border-radius: var(--radius-large); background: var(--surface); color: var(--ink); overscroll-behavior: contain; opacity: 0; scale: 0.97; transition: opacity var(--fast), scale var(--fast), display var(--fast) allow-discrete, overlay var(--fast) allow-discrete; }
dialog[open] { opacity: 1; scale: 1; transition-duration: 200ms; transition-timing-function: var(--ease-out); }
dialog::backdrop { background: oklch(25.8% 0.018 0 / 0.5); opacity: 0; transition: inherit; }
dialog[open]::backdrop { opacity: 1; }
@starting-style {
  dialog[open] { opacity: 0; scale: 0.97; }
  dialog[open]::backdrop { opacity: 0; }
}
form { display: grid; gap: 16px; }
label { display: grid; gap: 6px; font-size: 15px; }
input, select, textarea { width: 100%; min-height: 44px; padding: 10px 12px; border: 1px solid var(--control); border-radius: var(--radius); background: var(--page); color: inherit; font: inherit; font-size: 16px; }
textarea { resize: vertical; }
input::placeholder { color: var(--muted); opacity: 1; }
.error { color: var(--accent); font-weight: 600; }
.actions { display: flex; gap: 8px; }
</style>
