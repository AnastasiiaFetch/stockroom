import assert from 'node:assert/strict';
import { test } from 'node:test';

import { needsReorder, searchInventory, type Item } from '../src/inventory.ts';

const items: Item[] = [
  { name: 'Ink pen', sku: 'P1', quantity: 1, reorder: 1 },
  { name: 'Book', sku: 'B2', quantity: 2, reorder: 0 },
  { name: 'Notebook', sku: 'N3', quantity: 0, reorder: 0 },
];

test('includes items at the reorder threshold', () => {
  assert.deepEqual(needsReorder(items), [items[0], items[2]]);
});

test('combines search results with reorder filtering', () => {
  const searchMatches = searchInventory(items, 'b2');
  assert.deepEqual(needsReorder(searchMatches), []);
  assert.deepEqual(needsReorder(searchInventory(items, 'note')), [items[2]]);
});