<script setup lang="ts">
const props = defineProps<{ list: string; id: string }>()
const router = useRouter()

/** Coming from the list, go back in history, which returns to the exact place that was clicked. */
function goBack(event: MouseEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const { back } = window.history.state ?? {}
  if (typeof back !== 'string' || router.resolve(back).path !== props.list) return
  event.preventDefault()
  router.back()
}
</script>

<template>
  <!-- Opened directly, there is no place to return to, so the link goes to the item in the list. -->
  <NuxtLink :to="{ path: list, hash: `#${id}` }" @click.capture="goBack"><slot /></NuxtLink>
</template>
