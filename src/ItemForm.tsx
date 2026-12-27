import { useState, type SubmitEvent } from 'react';

import { STOCK_LIMIT, type Item } from './inventory.ts';

type ItemFormProps = {
  onAdd: (item: Item) => string;
};

export const ItemForm = ({ onAdd }: ItemFormProps) => {
  const [error, setError] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const message = onAdd({
      name: String(data.get('name')),
      sku: String(data.get('sku')),
      quantity: Number(data.get('quantity')),
      reorder: Number(data.get('reorder')),
    });

    setError(message);
    if (!message) {
      form.reset();
      form.querySelector('input')?.focus();
    }
  };

  return (
    <section aria-labelledby="add-item">
      <h2 id="add-item">Add an inventory item</h2>
      <form onSubmit={handleSubmit} aria-describedby="message">
        <div className="fields">
          <label>
            Item name
            <input name="name" maxLength={80} required />
          </label>
          <label>
            SKU
            <input name="sku" maxLength={30} required />
          </label>
          <label>
            Opening stock
            <input
              name="quantity"
              type="number"
              min={0}
              max={STOCK_LIMIT}
              defaultValue={0}
              required
            />
          </label>
          <label>
            Reorder point
            <input
              name="reorder"
              type="number"
              min={0}
              max={STOCK_LIMIT}
              defaultValue={0}
              required
            />
          </label>
          <button type="submit">Add item</button>
        </div>
        <p id="message" role="status">
          {error}
        </p>
      </form>
    </section>
  );
};
