import { isStockCount, type Item } from './inventory.ts';

const storageKey = 'stockroom:inventory';

const isItem = (item: Item | null): item is Item =>
  typeof item?.name === 'string' &&
  typeof item.sku === 'string' &&
  isStockCount(item.quantity) &&
  isStockCount(item.reorder);

export const readItems = (): Item[] => {
  try {
    const items = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(items) ? items.filter(isItem) : [];
  } catch {
    return [];
  }
};

export const saveItems = (items: Item[]) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
};
