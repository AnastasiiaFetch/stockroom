export type Item = {
  name: string;
  sku: string;
  quantity: number;
  reorder: number;
};

export const STOCK_LIMIT = 99_999;

export const isStockCount = (value: number) =>
  Number.isInteger(value) && value >= 0 && value <= STOCK_LIMIT;

export const addItem = (items: readonly Item[], input: Item) => {
  const name = input.name.trim();
  const sku = input.sku.trim().toUpperCase();

  if (!name || !sku) return { error: 'Enter an item name and SKU.' };
  if (!isStockCount(input.quantity) || !isStockCount(input.reorder))
    return { error: 'Use whole numbers between 0 and 99,999.' };
  if (items.some((item) => item.sku === sku))
    return { error: 'An item with this SKU already exists.' };

  return { items: [...items, { ...input, name, sku }] };
};

export const adjustStock = (
  items: readonly Item[],
  sku: string,
  step: -1 | 1,
) =>
  items.map((item) => {
    if (item.sku !== sku) return item;

    const quantity = item.quantity + step;
    return isStockCount(quantity) ? { ...item, quantity } : item;
  });

export const searchInventory = (items: readonly Item[], search: string) => {
  const query = search.trim().toLowerCase();

  return items
    .filter(({ name, sku }) => (name + ' ' + sku).toLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name));
};

export const totalInventoryUnits = (items: readonly Item[]) =>
  items.reduce((total, item) => total + item.quantity, 0);
