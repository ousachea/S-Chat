import assert from 'node:assert/strict'
import test from 'node:test'
import { expressions } from '../data/expressions.ts'
import { outfitBacks } from '../data/outfitBacks.ts'
import { poseSketches } from '../data/poseSketches.ts'
import { outfitSketches } from '../data/outfitSketches.ts'
import { outfits } from '../data/outfits.ts'
import { poses } from '../data/poses.ts'
import { filterItems, formatList, type Filters } from '../utils/collection.ts'

const all: Filters = { query: '', category: '', favoritesOnly: false, sort: 'original' }
const run = (filters: Partial<Filters>, favorite = '') =>
  filterItems(outfits, { ...all, ...filters }, (o) => o.description, (o) => o.id === favorite).map((o) => o.number)

test('the library is complete and ids are unique', () => {
  assert.deepEqual([outfits.length, poses.length, expressions.length], [150, 20, 7])
  const items = [...outfits, ...poses, ...expressions]
  assert.equal(new Set(items.map((item) => item.id)).size, items.length)
  assert.deepEqual(Object.keys(outfitSketches), outfits.map((o) => o.id), 'every outfit has a drawing')
  assert.deepEqual(Object.keys(outfitBacks), outfits.map((o) => o.id), 'every outfit has a back')
  assert.deepEqual(Object.keys(poseSketches), poses.map((pose) => pose.id), 'every pose has a drawing')
})

test('search, category, favorites and sort', () => {
  assert.equal(run({}).length, 150)
  assert.deepEqual(run({ query: '  HOLLYWOOD waves ' }), [10])
  assert.deepEqual(run({ category: 'Luxury' }), [4, 16, 19, 30])
  assert.deepEqual(run({ favoritesOnly: true }, 'outfit-05'), [5])
  assert.deepEqual(run({ sort: 'favorites' }, 'outfit-05').slice(0, 3), [5, 1, 2])
  assert.equal(run({ sort: 'alphabetical' })[0], 60)
  assert.equal(outfits[0]!.number, 1, 'sorting must not reorder the source data')
})

test('copied lists keep their line breaks', () => {
  assert.equal(formatList('Poses', [{ name: 'A', number: 1 }, { name: 'B' }], ['x', 'y\nz']), 'POSES\n\n1. A\nx\n\nB\ny\nz')
})
