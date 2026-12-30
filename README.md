# MenuMate

React + Vite restaurant menu, cart and delivery checkout experience.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```

## Current architecture

- Menu data is stored in `src/data/menuItems.js`.
- Cart state is centralized in `App.jsx`.
- Cart items persist in localStorage with validation.
- Checkout uses a hash route (`#checkout`) and reuses current cart data.
- Pending order requests are stored locally for this frontend milestone.
- Payment and restaurant submission require a server/backend integration.
- Delivery fees require a configured pricing rule.

## Production limitations

- No verified payment provider is connected.
- No restaurant order endpoint is connected.
- No server-side order total calculation.
- No delivery assignment or tracking.
- No customer order history backend.
- Contact details and opening hours must be supplied by the restaurant before publication.
