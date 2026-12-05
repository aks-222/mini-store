# Mini Store

An Arabic-first, right-to-left storefront built with the Next.js App Router.
This is a learning project: the storefront is complete and the UI is in Arabic,
while checkout, real authentication, and live product data are deliberately
out of scope.

## What is in it

- Home page with a hero and featured products
- Product listing with URL-based search (`/products?q=...`)
- Product detail pages with add to cart and wishlist
- Cart with quantity controls and an order summary
- Wishlist page and header counter
- Category index and per-category pages
- Dashboard with store totals in a table
- Login and register forms with client-side validation (UI only)
- Custom 404 page
- Automatic light/dark theme from the operating system setting

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4,
shadcn/ui on Base UI, lucide-react, react-hook-form with Zod, tw-animate-css,
and IBM Plex Sans Arabic loaded through `next/font`.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Project structure

```
app/          routes: home, products, product detail, cart, wishlist,
              categories, dashboard, login, register, not-found
components/   ProductCard, AddToCartIconButton, AddToCartButton, WishListButton,
              CartCount, WishListCount, SearchForm, LoginForm, RegisterForm,
              EmptyState, and the shadcn/ui primitives
context/      CartContext and WishListContext
data/         local product fixtures (six products)
lib/          API client, Zod schemas, category labels
types/        shared TypeScript types
```

## State

Cart and wishlist are React Context providers mounted in the root layout, so
the header counters and the pages read the same state. That state lives in
memory; reloading the page clears the cart and the wishlist.

## Data

The pages currently read from `data/products.ts`. `lib/api/products.ts` already
contains a Fake Store API client with `getProducts`, `getProduct`, and
`getCategories`, but it is not connected to the pages yet. The remaining work
is to wire it in, add loading and error states, then delete the local fixtures.

## Authentication

The login and register forms validate input on the client with React Hook Form
and Zod. They do not call a backend, and there are no sessions or protected
routes.

## Notes

- Media is shown as monogram placeholders; the project ships without photos.
- The interface is Arabic and RTL. Route slugs stay in English.
- The theme follows the operating system preference; there is no manual toggle.
- The catalog is small and there is no pagination by design.
