const form = document.querySelector('#item-form');
const itemsBody = document.querySelector('#items');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty');
const message = document.querySelector('#message');
const storageKey = 'stockroom:inventory';

const readItems = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

let items = readItems();

const saveItems = (next) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
    items = next;
    message.textContent = '';
    return true;
  } catch {
    message.textContent = 'Unable to save inventory in this browser.';
    return false;
  }
};

const adjust = (sku, amount) => {
  const item = items.find((entry) => entry.sku === sku);
  if (!item || item.quantity + amount < 0 || item.quantity + amount > 99999) return;

  const next = items.map((entry) =>
    entry.sku === sku ? { ...entry, quantity: entry.quantity + amount } : entry,
  );
  if (saveItems(next)) render();
};

const render = () => {
  const term = search.value.trim().toLowerCase();
  const matching = items
    .filter(({ name, sku }) => (name + ' ' + sku).toLowerCase().includes(term))
    .sort((left, right) => left.name.localeCompare(right.name));

  itemsBody.replaceChildren();
  for (const item of matching) {
    const row = itemsBody.insertRow();
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = item.name;
    row.append(name);
    row.insertCell().textContent = item.sku;
    const quantity = row.insertCell();
    const low = item.quantity <= item.reorder;
    quantity.textContent = low ? item.quantity + ' · Reorder' : String(item.quantity);
    quantity.classList.toggle('mark', low);
    row.insertCell().textContent = String(item.reorder);

    const controls = row.insertCell();
    for (const [label, amount] of [['Remove one', -1], ['Add one', 1]]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = amount > 0 ? '+1' : '−1';
      button.setAttribute('aria-label', label + ' for ' + item.name);
      button.disabled = amount < 0 ? item.quantity === 0 : item.quantity === 99999;
      button.addEventListener('click', () => {
        adjust(item.sku, amount);
        const replacement = Array.from(itemsBody.querySelectorAll('button')).find(
          (entry) => entry.getAttribute('aria-label') === button.getAttribute('aria-label'),
        );
        if (replacement && !replacement.disabled) replacement.focus();
        else replacement?.parentElement.querySelector('button:not(:disabled)')?.focus();
      });
      controls.append(button);
    }
  }

  empty.hidden = matching.length > 0;
  empty.textContent = term ? 'No matching inventory items.' : 'Add an item to start tracking stock.';
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const sku = String(data.get('sku')).trim().toUpperCase();
  if (!name || !sku) {
    message.textContent = 'Enter an item name and SKU.';
    return;
  }
  if (items.some((item) => item.sku === sku)) {
    message.textContent = 'An item with this SKU already exists.';
    return;
  }

  const item = { name, sku, quantity: Number(data.get('quantity')), reorder: Number(data.get('reorder')) };
  if (saveItems([...items, item])) {
    form.reset();
    render();
  }
});

search.addEventListener('input', render);
render();
