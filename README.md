# Eyomer Hotel

A premium hotel website and guest-services platform for Eyomer Hotel in Bole, Addis Ababa, Ethiopia.

## Product direction

The project aims to create an elegant, mobile-first digital experience for hotel guests and staff. It includes a public hotel website, reservation requests without online payment, a bilingual QR restaurant menu, room-specific guest services, and a secure administration area.

## Current implementation

- React 19, TypeScript, Vite and Tailwind CSS v4.
- Centralized brand tokens in `src/index.css`.
- Responsive public-facing landing page with hotel story, rooms, experiences, meetings and contact sections.
- Reservation enquiries are directed to the hotel's reservations email. No online payment is collected.
- GitHub Actions checks TypeScript, ESLint and production build.

## Local development

Requirements: Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Brand and content

See [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) for the visual direction and centralized theme tokens. The current remote photography is temporary art direction and must be replaced with hotel-owned images before launch. Confirm rates and service details with hotel management.

## Delivery roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) for the planned phases and acceptance criteria.
