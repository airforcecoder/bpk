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

- Ian Wright
- Raphael Lobatos
- Karan Dhami
- Kamran Hessabi
- Parsa Valizadeh Asl — Team lead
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

This is our planned CSC 191 timeline based on the Jira backlog, verified November 30, 2026. Each of the 29 stories is estimated at 4 story points (approximately 4 hours under our team's estimation convention). Total planned effort: 116 story points. Features and sprint assignments may change during planning.

### Sprint 5 (Jan 26 – Feb 8, 2027) — 20 story points

- Database foundation, migrations and local storage ([BPK-159](https://bpk-techmix27.atlassian.net/browse/BPK-159))
- Pickup availability API, slots and closures ([BPK-158](https://bpk-techmix27.atlassian.net/browse/BPK-158))
- Checkout intent API for provisional orders ([BPK-157](https://bpk-techmix27.atlassian.net/browse/BPK-157))
- Admin product add/edit forms ([BPK-150](https://bpk-techmix27.atlassian.net/browse/BPK-150))
- Protected admin dashboard access and navigation ([BPK-57](https://bpk-techmix27.atlassian.net/browse/BPK-57))

### Sprint 6 (Feb 9 – Feb 22, 2027) — 24 story points

- Persistent order intents and confirmed orders ([BPK-160](https://bpk-techmix27.atlassian.net/browse/BPK-160))
- Admin pickup schedule editor and blocked dates ([BPK-161](https://bpk-techmix27.atlassian.net/browse/BPK-161))
- Customer pickup checkout form ([BPK-162](https://bpk-techmix27.atlassian.net/browse/BPK-162))
- Product stock model and admin quantity API ([BPK-163](https://bpk-techmix27.atlassian.net/browse/BPK-163))
- Customer contact form and validation ([BPK-164](https://bpk-techmix27.atlassian.net/browse/BPK-164))
- Catering request submission and durable receipt ([BPK-151](https://bpk-techmix27.atlassian.net/browse/BPK-151))

### Sprint 7 (Feb 23 – Mar 8, 2027) — 24 story points

- Checkout summary, tax and sandbox payments ([BPK-12](https://bpk-techmix27.atlassian.net/browse/BPK-12))
- Order status rules and fulfillment API ([BPK-67](https://bpk-techmix27.atlassian.net/browse/BPK-67))
- Admin order inbox, details and filtering ([BPK-77](https://bpk-techmix27.atlassian.net/browse/BPK-77))
- Persistent product catalog and media references ([BPK-165](https://bpk-techmix27.atlassian.net/browse/BPK-165))
- Admin catering inbox and request status ([BPK-166](https://bpk-techmix27.atlassian.net/browse/BPK-166))
- Secure contact submissions and confirmation ([BPK-167](https://bpk-techmix27.atlassian.net/browse/BPK-167))

### Sprint 8 (Mar 9 – Mar 21, 2027) — 24 story points

- Hosted payment integration and verified order confirmation ([BPK-168](https://bpk-techmix27.atlassian.net/browse/BPK-168))
- Order receipts and shared outbound email service ([BPK-55](https://bpk-techmix27.atlassian.net/browse/BPK-55))
- Admin business details editor ([BPK-169](https://bpk-techmix27.atlassian.net/browse/BPK-169))
- Admin fulfillment UI and cancellation ([BPK-170](https://bpk-techmix27.atlassian.net/browse/BPK-170))
- Server-stored announcements and public notices ([BPK-171](https://bpk-techmix27.atlassian.net/browse/BPK-171))
- Server-side stock validation when submitting orders ([BPK-172](https://bpk-techmix27.atlassian.net/browse/BPK-172))

### Sprint 9 (Mar 22 – Apr 4, 2027) — 24 story points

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

![Banana Pudding Krazy conceptual entity relationship diagram](docs/erd-diagram.svg)

<details>
<summary>View editable Mermaid source</summary>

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

</details>

Product retirement should preserve historical order records. Customer information will need appropriate access controls and retention rules. Payment card information is intended to stay with the hosted payment provider, not our database.

## Technologies

| Currently used | Planned |
|---|---|
| React, TypeScript, Vite, HTML/CSS | PostgreSQL |
| Node.js, Express | Hosted backend, hosted payment processing and email notifications |
| Vitest, Supertest, GitHub Actions | End-to-end production testing |
| GitHub Pages (frontend demo) | Production deployment |

## Testing

Formal system, end-to-end, security and client acceptance testing will be completed in CSC 191. During CSC 190, the team already implemented automated frontend and backend tests; the November 29 project check recorded 142 passing tests (120 server and 22 frontend).

Run the current checks from the repository root:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## Deployment

The [current GitHub Pages demo](https://airforcecoder.github.io/bpk/) hosts the frontend with sample data. The Express API runs locally; live orders, payments and persistent storage are not deployed.

Production hosting, database configuration, secure payment integration and final deployment instructions are planned for CSC 191.

## Developer instructions

The following instructions support local development. Full production developer and maintenance instructions will be completed in CSC 191.

### Running locally

Requires Node.js 22 or newer.

```bash
npm run install:all
npm run dev
```

- Frontend: http://localhost:5173/bpk/
- API: http://localhost:3001/api/products

For local admin testing, copy [`server/.env.example`](server/.env.example) to `server/.env` and set your own development credentials. Never commit the `.env` file.

See [Developer documentation](docs/DEVELOPMENT.md) for project structure, authentication setup, API endpoints, validation, examples and known limitations.
