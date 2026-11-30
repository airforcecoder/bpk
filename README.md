# Banana Pudding Krazy

<p align="center">
  <img src="docs/bpk-project-mascot.png" alt="Tech Mix 27 Banana Pudding Krazy project mascot" width="360" />
</p>

**Tech Mix 27 | Sacramento State | CSC 190 / CSC 191 Senior Project**

[View our website demo](https://airforcecoder.github.io/bpk/)

## Project overview

We are developing a full-stack website for Banana Pudding Krazy, a specialty dessert and catering business. The goal is to give customers a place to browse the menu, customize products, and place pickup orders online. The business owner will have an admin dashboard for managing products, availability, pickup schedules, orders and sales.

Our Fall 2026 work focuses on building the customer-facing website and the foundation for the backend. In Spring 2027 we plan to connect the remaining features to persistent storage, payment processing and the admin tools.

## Development team

- Ian Wright — Team lead
- Raphael Lobatos
- Karan Dhami
- Kamran Hessabi
- Parsa Valizadeh Asl
- Margarette Ona

## Current features (Fall 2026)

- Homepage, navigation, menu, About and catering pages.
- Product cards and details with size options, customizations, quantity controls, search, filtering and sold-out states.
- Shopping cart with add, remove, quantity updates, subtotal calculations and a navbar cart count.
- Product catalog API integration in local development, with demo data on GitHub Pages.
- Development administrator authentication, dashboard with sample data, and product create/update API foundation.
- Announcement editor and public notice prototype.
- Catering form with validation; submissions are not saved or sent yet.

The public demo is frontend-only. Production payments, order fulfillment, durable storage and production authentication are still in development.

## Sprint 5–9 timeline (Spring 2027)

This is our current planned Jira backlog as of November 29, 2026. Features and sprint assignments may change during planning.

### Sprint 5 (Jan 26 – Feb 8, 2027)

- Database foundation, migrations and local storage ([BPK-159](https://bpk-techmix27.atlassian.net/browse/BPK-159))
- Pickup availability API, slots and closures ([BPK-158](https://bpk-techmix27.atlassian.net/browse/BPK-158))
- Checkout intent API for provisional orders ([BPK-157](https://bpk-techmix27.atlassian.net/browse/BPK-157))
- Admin product add/edit forms ([BPK-150](https://bpk-techmix27.atlassian.net/browse/BPK-150))
- Protected admin dashboard access and navigation ([BPK-57](https://bpk-techmix27.atlassian.net/browse/BPK-57))

### Sprint 6 (Feb 9 – Feb 22, 2027)

- Persistent order intents and confirmed orders ([BPK-160](https://bpk-techmix27.atlassian.net/browse/BPK-160))
- Admin pickup schedule editor and blocked dates ([BPK-161](https://bpk-techmix27.atlassian.net/browse/BPK-161))
- Customer pickup checkout form ([BPK-162](https://bpk-techmix27.atlassian.net/browse/BPK-162))
- Product stock model and admin quantity API ([BPK-163](https://bpk-techmix27.atlassian.net/browse/BPK-163))
- Customer contact form and validation ([BPK-164](https://bpk-techmix27.atlassian.net/browse/BPK-164))
- Catering request submission and durable receipt ([BPK-151](https://bpk-techmix27.atlassian.net/browse/BPK-151))

### Sprint 7 (Feb 23 – Mar 8, 2027)

- Checkout summary, tax and sandbox payments ([BPK-12](https://bpk-techmix27.atlassian.net/browse/BPK-12))
- Order status rules and fulfillment API ([BPK-67](https://bpk-techmix27.atlassian.net/browse/BPK-67))
- Admin order inbox, details and filtering ([BPK-77](https://bpk-techmix27.atlassian.net/browse/BPK-77))
- Persistent product catalog and media references ([BPK-165](https://bpk-techmix27.atlassian.net/browse/BPK-165))
- Admin catering inbox and request status ([BPK-166](https://bpk-techmix27.atlassian.net/browse/BPK-166))
- Secure contact submissions and confirmation ([BPK-167](https://bpk-techmix27.atlassian.net/browse/BPK-167))

### Sprint 8 (Mar 9 – Mar 21, 2027)

- Hosted payment integration and verified order confirmation ([BPK-168](https://bpk-techmix27.atlassian.net/browse/BPK-168))
- Order receipts and shared outbound email service ([BPK-55](https://bpk-techmix27.atlassian.net/browse/BPK-55))
- Admin business details editor ([BPK-169](https://bpk-techmix27.atlassian.net/browse/BPK-169))
- Admin fulfillment UI and cancellation ([BPK-170](https://bpk-techmix27.atlassian.net/browse/BPK-170))
- Server-stored announcements and public notices ([BPK-171](https://bpk-techmix27.atlassian.net/browse/BPK-171))
- Server-side stock validation when submitting orders ([BPK-172](https://bpk-techmix27.atlassian.net/browse/BPK-172))

### Sprint 9 (Mar 22 – Apr 4, 2027)

- Fulfillment and catering follow-up emails ([BPK-173](https://bpk-techmix27.atlassian.net/browse/BPK-173))
- Product retirement and ingredient/allergen editing ([BPK-174](https://bpk-techmix27.atlassian.net/browse/BPK-174))
- Pickup capacity enforcement ([BPK-175](https://bpk-techmix27.atlassian.net/browse/BPK-175))
- Sales analytics by date, revenue and order status ([BPK-8](https://bpk-techmix27.atlassian.net/browse/BPK-8))
- Product, flavor and size sales rankings ([BPK-10](https://bpk-techmix27.atlassian.net/browse/BPK-10))
- End-to-end testing, security and deployment readiness ([BPK-176](https://bpk-techmix27.atlassian.net/browse/BPK-176))

## Website screenshots

Current working GUI: [Home](https://airforcecoder.github.io/bpk/#/), [Menu](https://airforcecoder.github.io/bpk/#/menu), [Cart](https://airforcecoder.github.io/bpk/#/cart), [Catering](https://airforcecoder.github.io/bpk/#/catering), [Admin login](https://airforcecoder.github.io/bpk/#/admin/login).

The following screenshots were captured from our working frontend demo on November 30, 2026. The public demo uses sample data; orders and catering requests are not submitted or saved, payments are not enabled, and the admin authentication API runs locally.

| Home | Menu and filters |
| --- | --- |
| <img src="docs/screenshots/home.png" alt="BPK homepage with announcements and featured products" width="360" /> | <img src="docs/screenshots/menu.png" alt="Product catalog with search, sorting, availability and sold-out products" width="360" /> |

| Product details | Shopping cart |
| --- | --- |
| <img src="docs/screenshots/product-details.png" alt="Product modal with size, customization and quantity options" width="360" /> | <img src="docs/screenshots/cart.png" alt="Cart with multiple products, quantities and calculated total" width="360" /> |

| Catering request | Request review |
| --- | --- |
| <img src="docs/screenshots/catering.png" alt="Catering request form using example information" width="360" /> | <img src="docs/screenshots/catering-review.png" alt="Catering request preview, not submitted or saved" width="360" /> |

| About | Admin sign-in |
| --- | --- |
| <img src="docs/screenshots/about.png" alt="Business About page and contact information" width="360" /> | <img src="docs/screenshots/admin-login.png" alt="Restricted administrator sign-in interface" width="360" /> |

The screenshots show the actual implemented GUI rather than the original Figma prototype. See [screenshot instructions](docs/screenshots/README.md) for updating these images in future sprints.

## Entity relationship diagram (ERD)

Our proposed relational database design is based on the Fall 2026 project presentation. It shows the planned product catalog, availability, customer orders, pickup slots, admin users, notices and catering requests. The diagram is conceptual; the current application does not yet have a deployed PostgreSQL database.

```mermaid
erDiagram
    PRODUCTS ||--o{ PRODUCT_SIZES : has
    PRODUCTS ||--o{ AVAILABILITY : tracks
    PRODUCTS ||--o{ ORDER_ITEMS : referenced_by
    PICKUP_SLOTS ||--o{ ORDERS : scheduled_for
    ORDERS ||--|{ ORDER_ITEMS : contains
    ORDERS ||--o{ NOTICES : generates

    PRODUCTS {
        string id PK
        string name
        string description
        string image_ref
        string status
    }
    PRODUCT_SIZES {
        string id PK
        string product_id FK
        string size
        decimal price
    }
    AVAILABILITY {
        string id PK
        string product_id FK
        date day
        int quantity
    }
    PICKUP_SLOTS {
        string id PK
        date day
        string time_window
        int max_orders
    }
    ORDERS {
        string id PK
        string pickup_slot_id FK
        string customer_name
        string customer_email
        string customer_phone
        string status
        decimal total
    }
    ORDER_ITEMS {
        string id PK
        string order_id FK
        string product_id FK
        string selected_size
        int quantity
        decimal unit_price
    }
    ADMIN_USERS {
        string id PK
        string email
        string role
        string password_hash
    }
    NOTICES {
        string id PK
        string order_id FK
        string type
        datetime sent_at
    }
    CATERING_REQUESTS {
        string id PK
        string customer_name
        string customer_email
        date event_date
        int headcount
        string status
    }
```

Product retirement should preserve historical order records. Customer information will need appropriate access controls and retention rules. Payment card information is intended to stay with the hosted payment provider, not our database.

## Technologies

| Currently used | Planned |
|---|---|
| React, TypeScript, Vite, HTML/CSS | PostgreSQL |
| Node.js, Express | Hosted backend, hosted payment processing and email notifications |
| Vitest, Supertest, GitHub Actions | End-to-end production testing |
| GitHub Pages (frontend demo) | Production deployment |

## Developer documentation

## Project layout

| Folder | What it is |
|---|---|
| `client/` | React + Vite frontend (deployed to GitHub Pages) |
| `server/` | Node + Express + TypeScript product API |
| `shared/` | Code used by both, currently the `Product` type and product seed data |

## Running locally

Needs Node 22 or newer.

```bash
# once, from the repo root: installs root, client and server packages
npm run install:all

# starts the frontend and the API together
npm run dev
```

- Frontend: http://localhost:5173/bpk/
- API: http://localhost:3001/api/products

`npm run dev` runs both with [concurrently](https://www.npmjs.com/package/concurrently). Output is labeled `[client]` and `[server]`, and the API restarts when you save a file in `server/` or `shared/`. Stop both with `Ctrl+C`.

To run only one side: `npm --prefix client run dev` or `npm --prefix server run dev`.

Other root scripts:

| Command | What it does |
|---|---|
| `npm test` | Runs server and frontend tests (Vitest + Supertest) |
| `npm run typecheck` | Type checks the server and the client |
| `npm run build` | Builds the frontend into `client/dist` |
| `npm run lint` | Lints the frontend |

## Development Authentication (BPK-86)
 Copy the example configuration file:

  `cp server/.env.example server/.env`
  Update server/.env with local development credentials:

  NODE_ENV=development
 
  DEV_ADMIN_USERNAME=admin
  DEV_ADMIN_EMAIL=admin@example.com
  DEV_ADMIN_PASSWORD=password123
  Development Administrator Account

  The administrator account is intended for local development only.

  A demo administrator account is created only when:

  `NODE_ENV=development`

No demo administrator account is created in production.

Administrator credentials are loaded from environment variables rather than being stored in source code.

Authentication Endpoints
Endpoint	            Purpose
POST /api/auth/login	Authenticates an administrator and creates a session
GET /api/auth/session	Validates the current session
POST /api/auth/logout	Invalidates the current session

Successful login creates a server-side session and stores the session identifier in an HttpOnly cookie.

Authentication Tests

The authentication test suite verifies:

Successful login
Invalid credentials
Session creation
Session validation
Session expiration
Logout/session invalidation
Administrator authorization checks
Development-only account restrictions

## Product API (BPK-140)

Product data lives in one place: [`shared/product.ts`](shared/product.ts). It defines the `Product` type and the seed products. The API serves it, and the frontend's existing `client/src/data/mockProducts.ts` re-exports it, so editing that one file updates both.

Product photos are not served by the API. Each product's `imageRef` (for example `/images/og-nilla.jpg`) points at a file in `client/public/images/`, and the browser loads it from the frontend.

### Endpoints

| Request | Response |
|---|---|
| `GET /api/products` | `200` with an array of all products |
| `GET /api/products/:id` | `200` with one product |
| `GET /api/products/:id` with a malformed id | `400` `INVALID_PRODUCT_ID` |
| `GET /api/products/:id` with an id no product has | `404` `PRODUCT_NOT_FOUND` |
| `POST /api/products` (dev only) | `201` with the created product, see [Writing products](#writing-products-bpk-59-dev-only) |
| `PUT /api/products/:id` (dev only) | `200` with the updated product |
| Any other `/api` route | `404` `NOT_FOUND` |
| Unexpected server error | `500` `INTERNAL_ERROR` |

Product ids look like `prod-001` (`prod-` followed by digits). Anything else, like `abc` or `PROD-001`, is a 400.

Every error uses the same JSON shape:

```json
{
  "error": {
    "code": "PRODUCT_NOT_FOUND",
    "message": "No product found with id \"prod-999\"."
  }
}
```

### Writing products (BPK-59, dev only)

`POST` and `PUT` let you add and edit products while developing, for example to try out the menu with more products. They are a stepping stone to a real admin flow, not that flow yet.

**Changes are in memory only.** The server copies the seed products from `shared/product.ts` into memory when it starts. GET requests read from that copy, so creates and updates show up right away, but they are lost when the server restarts (including when `npm run dev` reloads after you save a file). `shared/product.ts` is never changed.

#### Dev-only gating

There is no authentication yet, so anyone who could reach these endpoints could change the menu. They are **off by default** and only registered when the server is started with `--enable-product-writes` and `NODE_ENV` is not `production`:

| Started with | POST / PUT |
|---|---|
| `npm run dev` (passes `--enable-product-writes`) | on |
| `npm start`, or anything without the flag | off: they return `404` `NOT_FOUND` like any unknown route |
| `NODE_ENV=production`, with or without the flag | off |

Because they are opt-in, a host that forgets to set `NODE_ENV` still doesn't expose them. The server logs which mode it is in when it starts. The check is `writeRoutesEnabled()` in [`server/src/app.ts`](server/src/app.ts).

#### POST /api/products

Creates a product and returns `201` with the product and a `Location` header such as `/api/products/prod-008`.

```bash
curl -X POST http://localhost:3001/api/products \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Strawberry Shortcake",
    "description": "Vanilla pudding with strawberries and shortcake crumbles.",
    "price": 10,
    "imageRef": "/images/strawberry-shortcake.jpg",
    "availability": "available",
    "sizes": [{ "name": "Mini (8oz)", "price": 10 }]
  }'
```

**Ids:** leave `id` out and the server assigns the next one (one more than the highest `prod-NNN` in use, so `prod-008` with the current seed data). You can send your own `id` instead. It must look like `prod-001` (`400` otherwise) and not already be used (`409` `DUPLICATE_PRODUCT_ID` otherwise).

#### PUT /api/products/:id

Replaces the product with that id and returns `200` with the new version.

**PUT is a full replace, not a partial update.** Send the whole product. Any optional field you leave out (`sizes`, `customizations`, `nutrition`) is removed. To change one field, GET the product, edit it, and PUT it back. `id` in the body is optional, but if you send it, it must match the URL, since ids can't be changed.

```bash
curl -X PUT http://localhost:3001/api/products/prod-003 \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Chocolate Oreo Blast",
    "description": "Chocolate pudding layered with Oreos and bananas.",
    "price": 9,
    "imageRef": "/images/chocolate-oreo-blast.jpg",
    "availability": "available",
    "sizes": [{ "name": "Mini (8oz)", "price": 9 }, { "name": "Selfie (16oz)", "price": 15 }]
  }'
```

#### Validation

Bodies are checked against the `Product` type in `shared/product.ts`:

| Field | Rule |
|---|---|
| `name`, `description`, `imageRef` | Required, non-blank strings (trimmed before saving) |
| `price` | Required number, `0` or more (`"9.00"` as a string is rejected) |
| `availability` | Required, `"available"` or `"unavailable"` |
| `id` | Optional, `prod-` followed by digits |
| `sizes` | Optional array of `{ name, price }` |
| `customizations` | Optional array of `{ id, name, price }` |
| `nutrition` | Optional `{ ingredients?: string[], allergens?: string[], status?: "approved" \| "pending" }` |

Unknown fields (at any level) and `null` values are rejected, so a typo like `"prise"` fails instead of being silently dropped. One `400` lists every problem in its message:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid product: name is required; price must not be negative."
  }
}
```

| Status | Code | When |
|---|---|---|
| `400` | `VALIDATION_ERROR` | Body is missing, not a JSON object, or breaks a rule above |
| `400` | `INVALID_JSON` | Body isn't valid JSON |
| `400` | `INVALID_PRODUCT_ID` | PUT URL id is malformed |
| `404` | `PRODUCT_NOT_FOUND` | PUT to an id no product has (PUT never creates) |
| `409` | `DUPLICATE_PRODUCT_ID` | POST with an id that is already used |
| `413` | `PAYLOAD_TOO_LARGE` | Body is over 100 KB |
| `415` (or other `4xx`) | `BAD_REQUEST` | Body can't be read, for example an unsupported charset or `Content-Encoding` |

PUT checks happen in this order: URL id format (`400`), product exists (`404`), then the body (`400`).

### Calling the API from the frontend

In development the Vite dev server forwards every `/api` request to `http://localhost:3001` (see `server.proxy` in [`client/vite.config.ts`](client/vite.config.ts)). Components call relative URLs like `fetch('/api/products')` and no CORS setup is needed.

Example component:

```tsx
import { useEffect, useState } from 'react'
import type { Product } from '../../../shared/product'

function ProductListExample() {
  const [products, setProducts] = useState<Product[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/products', { signal: controller.signal })
      .then(async (res) => {
        const body = await res.json()
        // Error responses carry { error: { code, message } }
        if (!res.ok) throw new Error(body.error?.message ?? `Request failed (${res.status})`)
        setProducts(body as Product[])
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Could not load products')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    // Cancel the request if the component unmounts
    return () => controller.abort()
  }, [])

  if (isLoading) return <p>Loading products...</p>
  if (error) return <p>{error}</p>

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name}: ${product.price.toFixed(2)}
        </li>
      ))}
    </ul>
  )
}

export default ProductListExample
```

The import path assumes the file is in `client/src/components/`. For one product, fetch `/api/products/prod-001` and check `res.status` for `400` or `404`.

### Server code

| File | Purpose |
|---|---|
| [`server/src/index.ts`](server/src/index.ts) | Starts the API on port 3001 (override with the `PORT` env variable) |
| [`server/src/app.ts`](server/src/app.ts) | `createApp()` builds the Express app without starting it, which the tests use. Also has the dev-only `writeRoutesEnabled()` check |
| [`server/src/routes/products.ts`](server/src/routes/products.ts) | The product endpoints |
| [`server/src/productStore.ts`](server/src/productStore.ts) | The in-memory product list the endpoints read and write |
| [`server/src/validateProduct.ts`](server/src/validateProduct.ts) | Validation for POST/PUT bodies |
| [`server/src/errors.ts`](server/src/errors.ts) | The shared JSON error format |
| [`server/test/products.test.ts`](server/test/products.test.ts) | GET endpoint tests, including the error cases |
| [`server/test/products.write.test.ts`](server/test/products.write.test.ts) | POST/PUT tests. Each test gets a fresh app and store, so they don't depend on order |

### Current frontend integration

- The menu uses `getProducts()` in `client/src/services/productService.ts`. Local development requests the product API; GitHub Pages and explicit demo mode use the shared mock products.
- The cart uses shared React context and pricing utilities; order submission and payment remain planned work.
- The admin dashboard uses sample summary data and is not connected to live business records.

### Known gaps

- **No persistence or auth for writes.** POST/PUT changes live in memory and are lost when the server restarts.
- **Authentication is development-focused.** The current administrator authentication implementation uses a development-only demo account and in-memory session storage. A database-backed identity system is future work.
- **The live site has no API.** GitHub Pages hosts the frontend only; the product service uses demo data there. A hosted backend is still needed.
- **Product content needs final client approval.** The catalog contains pudding products and associated images, some of which are provisional. Prices, photo matches, ingredients and allergens must be verified before production.
- **Checkout and fulfillment are not live.** The cart is functional, but order submission, payment, email notifications and database persistence are future work.
