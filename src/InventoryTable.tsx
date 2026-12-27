import { useState } from 'react';

import {
  needsReorder,
  searchInventory,
  STOCK_LIMIT,
  type Item,
} from './inventory.ts';

type InventoryTableProps = {
  items: Item[];
  onAdjust: (sku: string, step: -1 | 1) => void;
};

export const InventoryTable = ({ items, onAdjust }: InventoryTableProps) => {
  const [search, setSearch] = useState('');
  const [needsReorderOnly, setNeedsReorderOnly] = useState(false);

  const searched = searchInventory(items, search);
  const visible = needsReorderOnly ? needsReorder(searched) : searched;
  const empty = needsReorderOnly
    ? search.trim()
      ? 'No matching inventory items need reordering.'
      : 'No inventory items need reordering.'
    : search.trim()
      ? 'No matching inventory items.'
      : 'Add an item to start tracking stock.';

  return (
    <section aria-labelledby="inventory">
      <div className="toolbar">
        <h2 id="inventory">
          Inventory <span>{visible.length}</span>
        </h2>
        <div className="filters">
          <input
            aria-label="Search inventory"
            type="search"
            placeholder="Name or SKU"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <label className="checkbox">
            <input
              aria-label="Needs reorder"
              type="checkbox"
              checked={needsReorderOnly}
              onChange={(event) => setNeedsReorderOnly(event.target.checked)}
            />
            Needs reorder
          </label>
        </div>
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
