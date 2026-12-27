import { useState } from 'react';

import {
  searchInventory,
  STOCK_LIMIT,
  totalInventoryUnits,
  type Item,
} from './inventory.ts';

type InventoryTableProps = {
  items: Item[];
  onAdjust: (sku: string, step: -1 | 1) => void;
};

export const InventoryTable = ({ items, onAdjust }: InventoryTableProps) => {
  const [search, setSearch] = useState('');

  const visible = searchInventory(items, search);
  const totalUnits = totalInventoryUnits(visible);
  const empty = search.trim()
    ? 'No matching inventory items.'
    : 'Add an item to start tracking stock.';

  return (
    <section aria-labelledby="inventory">
      <div className="toolbar">
        <h2 id="inventory">
          Inventory <span>{visible.length} items</span>{' '}
          <span>{totalUnits} units</span>
        </h2>
        <input
          aria-label="Search inventory"
          type="search"
          placeholder="Name or SKU"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="scroll">
        <table aria-labelledby="inventory">
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">SKU</th>
              <th scope="col">On hand</th>
              <th scope="col">Reorder point</th>
              <th scope="col">Adjust stock</th>
            </tr>
          </thead>
          <tbody>
            {visible.map(({ name, sku, quantity, reorder }) => (
              <tr key={sku}>
                <th scope="row">{name}</th>
                <td data-label="SKU">{sku}</td>
                <td data-label="On hand" aria-live="polite">
                  {quantity} {quantity <= reorder && <strong>Reorder</strong>}
                </td>
                <td data-label="Reorder point">{reorder}</td>
                <td data-label="Adjust stock">
                  <button
                    type="button"
                    aria-label={'Remove one for ' + name + ' (' + sku + ')'}
                    disabled={quantity === 0}
                    onClick={() => onAdjust(sku, -1)}
                  >
                    −1
                  </button>
                  <button
                    type="button"
                    aria-label={'Add one for ' + name + ' (' + sku + ')'}
                    disabled={quantity === STOCK_LIMIT}
                    onClick={() => onAdjust(sku, 1)}
                  >
                    +1
                  </button>
                </td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={5} className="empty">
                  <span role="status">{empty}</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
