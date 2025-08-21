# FlowAutomate Mini E-commerce (Frontend Interview Assignment)

A Next.js 15 (App Router) + TypeScript + Tailwind CSS app implementing the required features:

- Product listing (grid) with image, title, price, category
- Search by title, sort by price (asc/desc), filter by category
- Product detail page with title, price, description, rating
- Add to Cart from detail page, persisted to localStorage
- Dark/Light mode toggle (persisted)
- Responsive, mobile-first UI with skeleton loaders and error states

## Tech
- Next.js App Router, TypeScript
- Tailwind CSS (v4)
- ESLint (Next core-web-vitals)

## Run locally

```bash
npm run dev
```

Visit http://localhost:3000. The home redirects to `/products`.

## Deploy
Deploy to Vercel (recommended). The app needs remote images from `fakestoreapi.com` which are configured in `next.config.ts`.

## Notes
- Cart and Theme are persisted via `localStorage` keys `ea.cart.v1` and `ea.theme.v1`.
- API calls use the Fake Store API.
