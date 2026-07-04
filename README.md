# Shopping App 🛍️

A responsive e-commerce web app built with Next.js, Tailwind CSS, and Zustand.

## Live Demo

[View on Vercel](https://shopping-app-nine-theta.vercel.app/)

## Features

- **Product listing** — FakeStore API, responsive 3-column grid
- **Category + price range** sidebar filters
- **URL-based filters** — state in URL (`?category=electronics&price=500`), survives refresh, shareable
- **Debounced search** (300ms) — no per-keystroke re-renders
- **Product detail** — dynamic routing `/product/[id]`, quantity selector
- **Cart** — Zustand, add/remove/quantity, persisted in localStorage
- **Skeleton loading** — cards shown during fetch
- **Responsive** — mobile sidebar toggle, adaptive grid

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Zustand
- FakeStore API

## Getting Started

```bash
git clone https://github.com/princeeeeeej/shopping-app
cd shopping-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Approach

Started with Navbar — layout anchor before anything else. Deferred search wiring until data layer ready.

Built product grid next using FakeStore API. Extracted ProductCard as dumb component — props in, render out, no logic inside. Grid just maps over filtered array.

Sidebar filters live in page.tsx as single source of truth. Sidebar and Grid receive state as props — clean, no deep drilling at this scale.

Cart needed global state across ProductCard, Navbar badge, and Cart page. Chose Zustand over Context — less boilerplate, built-in persist middleware handles localStorage automatically. Three actions: addItem, removeItem, updateQuantity.

URL-based filters replaced useState for category/price/search. useSearchParams + router.push means filter state survives refresh and is shareable via URL. URL = source of truth, removed redundant state.

Search debounced at 300ms — router.push on every keystroke caused too many re-renders. Timer resets on each keystroke, fires only after user pauses.

Performance: useMemo on filter chain — recalculates only when data, category, maxPrice, or search change.

## Project Structure

```
app/
  page.tsx              # Home — filter state, product listing
  cart/page.tsx          # Cart page
  product/[id]/          # Product detail dynamic route
components/
  Navbar.tsx             # Search + cart badge
  Sidebar.tsx            # Category + price filters
  ProductCard.tsx        # Single product card
  ProductsGrid.tsx       # Grid + skeleton loader
  ProductsSkeleton.tsx   # Skeleton card placeholder
  Footer.tsx
store/
  cartStore.ts           # Zustand cart store
  types.ts               # Shared TypeScript interfaces (DataItem, Product, CartItem, CartStore)
```
