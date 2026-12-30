<div align="center">

<img src="assets/brand/favicon-96x96.png" width="76" height="76" alt="Civis Atelier monogram">

# CIVIS ATELIER

**Independent fashion. Designed as an editorial experience.**

A full-stack e-commerce portfolio project with a responsive storefront, bilingual content, protected administration, and a server-validated checkout.

[Explore the live demo](https://civis-atelier.vercel.app/) · [Development](#development) · [Verification](#verification) · [Project notes](#project-notes)

<img src="https://img.shields.io/badge/Node.js-24-33483D?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 24"> <img src="https://img.shields.io/badge/JavaScript-ES%20modules-796C54?style=flat-square&logo=javascript&logoColor=white" alt="JavaScript ES modules"> <img src="https://img.shields.io/badge/Status-Portfolio%20demo-8C8070?style=flat-square" alt="Portfolio demo">

</div>

---

## What Civis Atelier does

Civis Atelier is an independent fashion storefront concept built around refined product imagery, quick browsing and a considered purchase experience. It also includes a back-office application for catalogue, stock, editorial content and order management.

| Storefront | Administration & infrastructure |
| --- | --- |
| Responsive catalogue, product pages and collection filters | Protected administration with Clerk identity |
| Colour and size selection, quick-add and shopping bag | Product, category, stock and media editing |
| Ukrainian / English interface and editorial content | Neon Postgres and Vercel Blob integration |
| Accessible product navigation and reduced-motion support | Server-side checkout validation, inventory checks and order idempotency |
| Search-friendly metadata, sitemap and sharing previews | WayForPay hosted checkout handoff and payment verification |

## Mobile readiness

The latest mobile update focuses on the purchase journey, from browsing to checkout:

- Quick-buy controls stay inside narrow and landscape viewports with larger touch targets.
- Shopping bag restoration rejects stale variants, merges duplicate entries and respects available stock.
- Checkout forms and order summaries reflow on smaller screens without horizontal overflow.
- Automated mobile geometry and cart-restoration regressions accompany existing checkout and validation tests.

## Technology

| Layer | Stack |
| --- | --- |
| Front end | HTML, CSS, vanilla JavaScript, GSAP |
| Application | Node.js 24, Express, ES modules |
| Identity | Clerk |
| Data and media | Neon Postgres, Vercel Blob |
| Payments | WayForPay hosted checkout |
| Build and hosting | esbuild, Sharp, Vercel |
| Testing | Node test runner |

## Development

**Requirements:** Node.js 24, npm, and your own isolated development resources if exercising authentication, persistence or checkout.

```bash
npm ci
npm run build
npm test
```

The build prepares optimized visual assets and bundles the client code; run it before testing because server-rendering tests rely on generated files.

To run the full local application, copy the example environment file:

```bash
cp .env.example .env.local
```

Configure your own **development-only** provider credentials and database. Keep `STORE_MODE=staging`, `PAYMENTS_MODE=test` and `SEO_INDEXING=disabled` for local verification. Confirm the database points to an isolated development instance before applying migrations or seed data.

```bash
npm run db:migrate
npm run db:seed
npm start
```

Open [http://localhost:3000](http://localhost:3000). Do not use production credentials or a production database for local experiments.

## Verification

```bash
npm run build
npm test
```

Coverage includes checkout fields, order/payment boundaries, access rules, product and stock validation, bilingual SSR and SEO, legal content, cart restoration and mobile quick-buy geometry.

The latest mobile update passed **36 automated tests** and isolated Chromium responsive checks at widths of 320, 375, 390, 430 and 844 px, using synthetic catalogue and quote data. Physical iOS/Android devices, live payment processing, fulfilment and real customer orders have not been validated by that audit.

## Project structure

```text
assets/       Product and editorial visual assets
db/           Versioned database migrations
docs/         Technical, visual, SEO and legal design notes
scripts/      Build, development, optimisation and seed scripts
server/       API routes, rendering, validation and payment services
shared/       Shared validation, SEO and responsive-layout utilities
src/          Express application entry point
tests/        Automated unit and integration-oriented tests
web/          Storefront, account, checkout and admin interfaces
```

## Project notes

- [Visual system](docs/visual-system.md)
- [Motion system](docs/motion-system.md)
- [SEO implementation](docs/seo.md)
- [Performance notes](PERFORMANCE.md)
- [Legal and launch readiness](docs/legal-review.md)

Civis Atelier is a portfolio demonstration, not a claim of commercial trading readiness. Real seller registration, approved contact and return details, inventory, fulfilment and payment configuration require separate verification before launch. The public repository intentionally excludes credentials and private configuration.

## License

Copyright © 2026 Vladislav Marchenko. All rights reserved. Public source is provided for portfolio review; see [LICENSE](LICENSE) for usage restrictions.
