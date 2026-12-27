# Stockroom

Track inventory by SKU, adjust one item at a time and see when stock reaches the reorder point. Search by name or SKU. Data stays in local storage in the current browser.

## Development

React 19, TypeScript, TSX and Vite. Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm test` for the inventory rules and `npm run build` for strict type checking and a production build.

The React components in `src/` handle input and display. Inventory rules live in `src/inventory.ts` and run independently of the DOM. Use `test/*.test.ts` for new Node tests. Keep the existing storage key and item fields compatible with saved inventories.
