<script setup lang="ts">
import { nextTick, ref } from 'vue'

const props = defineProps<{ id: string; name: string }>()
const { hasKey, setKey, photoOf, addPhoto, removePhoto } = usePhotos()
const { show } = useToast()

const picker = ref<HTMLInputElement>()
const keyField = ref<HTMLInputElement>()
const waiting = ref<(() => Promise<unknown>) | undefined>()
const draft = ref('')
const busy = ref(false)

/** Runs the action, asking for the upload key first if this browser does not have it. */
async function run(action: () => Promise<unknown>) {
  if (!hasKey.value) {
    waiting.value = action
    await nextTick()
    keyField.value?.focus()
    return
  }
  waiting.value = undefined
  busy.value = true
  await action()
  busy.value = false
  // The key was refused, so ask again and keep the chosen photo.
  if (!hasKey.value) await run(action)
}

function choose(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (file) run(() => addPhoto(props.id, file))
}

function saveKey() {
  if (!draft.value.trim()) return
  setKey(draft.value)
  draft.value = ''
  if (waiting.value) run(waiting.value)
}

function remove() {
  if (window.confirm(`Remove the photo of “${props.name}”? This cannot be undone.`)) {
    run(async () => { if (await removePhoto(props.id)) show('Photo removed') })
  }
}
</script>

<template>
  <div class="upload">
    <input ref="picker" type="file" accept="image/*" hidden :aria-label="`Photo of ${name}`" @change="choose">
    <button type="button" class="button" :disabled="busy" @click="picker?.click()">{{ busy ? 'Saving…' : photoOf(id) ? 'Replace photo' : 'Add photo' }}</button>
    <button v-if="photoOf(id)" type="button" class="button" :disabled="busy" @click="remove">Remove photo</button>
    <form v-if="waiting" @submit.prevent="saveKey">
      <label>
        Upload key
        <input ref="keyField" v-model="draft" type="password" autocomplete="current-password" enterkeyhint="done" required>
      </label>
      <button type="submit" class="button primary">Continue</button>
      <button type="button" class="button" @click="waiting = undefined">Cancel</button>
      <p>You only need to enter this once in each browser.</p>
    </form>
  </div>
</template>

<style scoped>
.upload { display: contents; }
form { display: flex; flex: 1 0 100%; flex-wrap: wrap; align-items: end; gap: 8px; }
label { display: grid; flex: 1 1 200px; gap: 4px; font-size: 15px; }
form input { width: 100%; min-height: 44px; padding: 0 12px; border: 1px solid var(--control); border-radius: var(--radius); background: var(--surface); color: inherit; font: inherit; font-size: 16px; }
p { flex-basis: 100%; color: var(--muted); font-size: 14px; }
</style>
