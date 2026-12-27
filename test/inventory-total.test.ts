import assert from 'node:assert/strict';
import { test } from 'node:test';

import { searchInventory, totalInventoryUnits } from '../src/inventory.ts';

const items = [
  { name: 'Widget A', sku: 'WA', quantity: 4, reorder: 1 },
  { name: 'Widget B', sku: 'WB', quantity: 7, reorder: 2 },
  { name: 'Gadget', sku: 'GA', quantity: 0, reorder: 0 },
];

test('totals visible units for all matching inventory items', () => {
  assert.equal(totalInventoryUnits(items), 11);
  assert.equal(totalInventoryUnits(searchInventory(items, 'Widget')), 11);
});

test('returns zero when the filtered inventory is empty', () => {
  assert.equal(totalInventoryUnits(searchInventory(items, 'missing')), 0);
  assert.equal(totalInventoryUnits([]), 0);
});
