import assert from 'node:assert/strict'
import test from 'node:test'
import { expressions } from '../data/expressions.ts'
import { outfitBacks } from '../data/outfitBacks.ts'
import { poseSketches } from '../data/poseSketches.ts'
import { outfitSketches } from '../data/outfitSketches.ts'
import { outfitCategories, outfits } from '../data/outfits.ts'
import { poses } from '../data/poses.ts'
import { filterItems, formatList, posePrompt, type Filters } from '../utils/collection.ts'

const all: Filters = { query: '', category: '', favoritesOnly: false, sort: 'original' }
const run = (filters: Partial<Filters>, favorite = '') =>
  filterItems(outfits, { ...all, ...filters }, (o) => o.description, (o) => o.id === favorite).map((o) => o.number)

test('the library is complete and ids are unique', () => {
  assert.deepEqual([outfits.length, poses.length, expressions.length], [410, 42, 7])
  const items = [...outfits, ...poses, ...expressions]
  assert.equal(new Set(items.map((item) => item.id)).size, items.length)
  assert.deepEqual(Object.keys(outfitSketches), outfits.map((o) => o.id), 'every outfit has a drawing')
  assert.deepEqual(Object.keys(outfitBacks), outfits.map((o) => o.id), 'every outfit has a back')
  assert.deepEqual(Object.keys(poseSketches), poses.map((pose) => pose.id), 'every pose has a drawing')
})

test('every style has 30 outfits, except the two larger sets of 100', () => {
  for (const category of outfitCategories) assert.equal(run({ category }).length, ['Slutty', 'Whore Dresses'].includes(category) ? 100 : 30, category)
})

test('search, category, favorites and sort', () => {
  assert.equal(run({}).length, 410)
  assert.deepEqual(run({ query: '  HOLLYWOOD waves ' }), [10])
  assert.ok(run({ query: "captain's" }).length, 'a typed straight apostrophe finds a curly one')
  assert.deepEqual(run({ category: 'Luxury' }), [4, 16, 19, 30, ...Array.from({ length: 26 }, (_, i) => 170 + i)])
  assert.deepEqual(run({ favoritesOnly: true }, 'outfit-05'), [5])
  assert.deepEqual(run({ sort: 'favorites' }, 'outfit-05').slice(0, 3), [5, 1, 2])
  assert.equal(run({ sort: 'alphabetical' })[0], 60)
  assert.equal(outfits[0]!.number, 1, 'sorting must not reorder the source data')
})

test('the seductive collection is complete and every pose has its own full-body prompt', () => {
  const detailed = poses.filter((pose) => pose.details)
  assert.deepEqual(['Standing Poses', 'Lying-Down Poses', 'Chair Poses', 'Table Poses', 'Additional Seductive Poses'].map((category) => detailed.filter((pose) => pose.category === category).length), [4, 4, 4, 4, 6])
  const prompts = detailed.map((pose) => posePrompt({ name: pose.name, details: pose.details! }))
  assert.equal(new Set(prompts).size, 22)
  assert.ok(prompts.every((prompt) => prompt.includes('adult') && prompt.includes('feet fully visible')))
})

test('copied lists keep their line breaks', () => {
  assert.equal(formatList('Poses', [{ name: 'A', number: 1 }, { name: 'B' }], ['x', 'y\nz']), 'POSES\n\n1. A\nx\n\nB\ny\nz')
})
