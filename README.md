# Eyomer Hotel

A premium, responsive hotel website and guest-services platform for Eyomer Hotel.

The project will begin with the public-facing website and evolve into a hotel operations platform with reservation management, QR-powered guest services, and role-based administration.

## Product direction

**Design direction:** Modern African boutique hospitality.

The experience should feel elegant, welcoming, contemporary, and locally grounded. The visual system will use refined typography, generous spacing, high-quality hotel imagery, restrained motion, and a mobile-first layout.

### Initial brand tokens

These are starting values, not permanent constraints. Keep them centralized so the hotel's visual identity can be updated without editing individual components.

| Token | Initial value | Purpose |
|---|---|---|
| Primary | `#173D35` | Forest green |
| Secondary | `#C6A46A` | Champagne gold |
| Accent | `#D9B98C` | Warm accent |
| Background | `#F7F4EC` | Warm ivory |
| Surface | `#FFFFFF` | Cards and panels |
| Foreground | `#252A28` | Main text |
| Border | `#E7E1D5` | Subtle borders |

## Product scope

- **Public website:** hotel story, rooms and suites, dining, facilities, experiences, gallery, location, and contact.
- **Reservations:** availability and reservation requests, with confirmation handled by hotel staff. Online payment is not required.
- **Digital restaurant menu:** mobile-friendly QR menu with categories, descriptions, prices, availability, and support for English and Amharic.
- **In-room guest services:** room-specific QR entry points for room service, housekeeping, additional requests, and hotel rules/guidelines.
- **Hotel administration:** operational dashboards for reservations, rooms, menu content, and guest requests.
- **Role hierarchy:** Super Admin, Admin, Reception, and Guest, with permissions enforced by the backend.

## Technology direction

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide icons

Backend technology and infrastructure will be selected in a later milestone. Do not treat backend services or integrations as implemented until they are designed, built, and tested.

## Delivery milestones

1. **Project foundation and design system** — repository conventions, frontend scaffold, brand tokens, typography, reusable UI primitives, and responsive foundations.
2. **Public hotel website** — premium homepage, rooms and suites, dining, facilities, gallery, contact/location, and responsive navigation.
3. **Reservation workflow** — availability presentation, reservation request form, confirmation workflow, and reception-facing reservation management. No online payment.
4. **Digital guest experience** — QR restaurant menu, room-specific QR guest portal, hotel rules, room-service and housekeeping requests.
5. **Administration and access control** — Super Admin, Admin, Reception, and Guest experiences with server-enforced permissions.
6. **Quality, launch, and operations** — accessibility, security, performance, SEO, end-to-end testing, deployment, backups, and operational documentation.

Each milestone will have scoped GitHub work items, acceptance criteria, a dedicated branch or focused feature branches, and a pull request for review. Milestones are completed in dependency order.

## Engineering principles

- Design the public website first; do not let unfinished administration features delay the initial visual experience.
- Mobile-first, accessible, and responsive by default.
- Centralize brand colors, typography, spacing, and component variants.
- Prefer reusable, typed components and clear feature boundaries.
- Keep secrets out of the repository and provide safe environment examples.
- Validate changes with formatting, linting, type checking, and relevant tests.
- Reservation requests are not online payments and must be clearly described to guests.
- Enforce authorization on the server, not only by hiding frontend controls.

## Repository status

The repository is being initialized. The first implementation target is the frontend foundation and public website design. Features listed above are planned until delivered and verified.

## License

To be decided by the repository owner.
