import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  addItem,
  adjustStock,
  searchInventory,
  STOCK_LIMIT,
} from '../src/inventory.ts';

const pen = { name: 'Ink pen', sku: 'P1', quantity: 2, reorder: 1 };
const book = { name: 'Book', sku: 'B2', quantity: 0, reorder: 0 };
const items = [pen, book];

test('normalizes SKUs and rejects duplicates even with different casing', () => {
  const input = { ...pen, name: ' Ink pen ', sku: ' p1 ' };
  assert.deepEqual(addItem([], input).items, [pen]);
  assert.ok(addItem(items, input).error);
});

test('stock counts must be whole numbers within range', () => {
  for (const value of [-1, 0.5, NaN, STOCK_LIMIT + 1]) {
    assert.ok(addItem([], { ...pen, quantity: value }).error);
    assert.ok(addItem([], { ...pen, reorder: value }).error);
  }
});

test('adjusting one SKU preserves the original stock and respects both limits', () => {
  assert.deepEqual(adjustStock(items, 'P1', -1), [
    { ...pen, quantity: 1 },
    book,
  ]);
  assert.equal(pen.quantity, 2);
  assert.deepEqual(adjustStock(items, 'B2', -1), items);
  const full = [{ ...book, quantity: STOCK_LIMIT }];
  assert.deepEqual(adjustStock(full, 'B2', 1), full);
});

test('matches names and SKUs without modifying the inventory order', () => {
  assert.deepEqual(searchInventory(items, ' INK '), [pen]);
  assert.deepEqual(searchInventory(items, 'b2'), [book]);
  assert.deepEqual(searchInventory(items, ''), [book, pen]);
  assert.deepEqual(items, [pen, book]);
});
