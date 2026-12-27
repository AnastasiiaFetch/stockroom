import { useState } from 'react';

import { ItemForm } from './ItemForm';
import { InventoryTable } from './InventoryTable';
import { addItem, adjustStock, type Item } from './inventory.ts';
import { readItems, saveItems } from './storage';

export const Stockroom = () => {
  const [items, setItems] = useState(readItems);
  const [saveError, setSaveError] = useState(false);

  const commit = (next: Item[]) => {
    const saved = saveItems(next);
    setSaveError(!saved);
    if (saved) setItems(next);
    return saved;
  };

  const handleAdd = (item: Item) => {
    const result = addItem(items, item);
    if (!result.items) return result.error;

    return commit(result.items) ? '' : 'Your item has not been added.';
  };

  const handleAdjust = (sku: string, step: -1 | 1) => {
    commit(adjustStock(items, sku, step));
  };

  return (
    <main>
      <header>
        <h1>Stockroom</h1>
        <span>Inventory ledger</span>
      </header>
      {saveError && (
        <p role="alert">Unable to save inventory in this browser.</p>
      )}
      <ItemForm onAdd={handleAdd} />
      <InventoryTable items={items} onAdjust={handleAdjust} />
    </main>
  );
};
