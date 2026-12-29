<script setup lang="ts">
import { expressions } from '~/data/expressions'

useHead({ title: 'Facial Expressions' })
const { expressionsText } = useLibrary()
const { filters, results, reset } = useCollection(expressions)
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Facial Expressions</h1>
      <CopyButton :text="expressionsText" label="Copy All Expressions" primary />
    </div>
    <CollectionToolbar v-model="filters" noun="expressions" :shown="results.length" :total="expressions.length" no-favorites />
    <div class="grid">
      <ItemCard v-for="expression in results" :key="expression.id" :item="expression" plain />
    </div>
    <EmptyResults v-if="!results.length" noun="expressions" :favorites-only="false" @reset="reset" />
  </div>
</template>
