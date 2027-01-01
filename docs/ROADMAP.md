# Eyomer Hotel delivery plan

This document is the source of truth for the implementation sequence. GitHub work items should map to these phases and their acceptance criteria.

## Delivery workflow

- Work in a focused branch; do not commit feature work directly to `main`.
- Keep each pull request reviewable and limited to one coherent change.
- Include the relevant issue-closing keyword in a pull request body when the work completes an issue.
- Run the checks relevant to the changed code before requesting review.
- The repository owner reviews and merges pull requests.
- Do not begin broad end-to-end acceptance testing until the planned implementation work is complete; use focused checks during development.

## Phase 1 — Project foundation and design system

**Outcome:** a working frontend foundation with a consistent, changeable design system.

Scope:
- React + TypeScript + Vite + Tailwind setup.
- Application entry point, routing foundation, and responsive page shell.
- Central brand tokens for color, typography, spacing, radii, and shadows.
- Reusable buttons, links, containers, cards, and navigation primitives.
- Font loading, icon conventions, and image handling.
- Linting, formatting, type checking, and test scripts.
- README and contributor/developer setup instructions.

Acceptance:
- A clean install and documented local development command work.
- Production build, lint, and type checks pass.
- Theme changes can be made centrally.
- Layout works on mobile, tablet, and desktop.

## Phase 2 — Public hotel website

**Outcome:** a polished public-facing website that communicates the hotel's identity and makes it easy to explore and request a reservation.

Scope:
- Global navigation and footer.
- Editorial homepage hero and reservation-search entry point.
- Welcome/story section.
- Rooms and suites listing/detail presentation.
- Dining, facilities, and guest experiences.
- Gallery, location/contact, and calls to action.
- Responsive states, loading/empty states where needed, metadata, and accessible interactions.

Acceptance:
- All public pages share the same design system.
- Navigation and calls to action work.
- Content hierarchy and imagery remain strong on small screens.
- No placeholder links or misleading booking/payment claims.

## Phase 3 — Reservation workflow

**Outcome:** guests can submit reservation requests and hotel staff can manage them.

Scope:
- Reservation data model and API.
- Date, guest, and room selection with availability rules.
- Guest contact details and request submission.
- Staff review, confirmation, rejection, and status tracking.
- Guest-facing confirmation/reference details and staff notifications.

Acceptance:
- Conflicting or invalid date ranges are rejected.
- Availability and reservation status are consistent.
- Request submission does not collect or imply online payment.
- Staff actions are permission-checked and auditable.

## Phase 4 — Digital guest experience

**Outcome:** guests can access restaurant and room services using QR codes.

Scope:
- Digital menu with categories, descriptions, prices, images, and availability.
- English and Amharic content support.
- Room-specific QR entry and guest session handling.
- Hotel rules and guest guidelines.
- Room-service, housekeeping, and other request submission.
- Staff request queue and status updates.

Acceptance:
- QR links open quickly and work well on phones.
- A room QR resolves only to the intended room context.
- Guest-facing pages do not expose other guests' personal information.
- Requests are traceable and visible to authorized staff.

## Phase 5 — Administration and role-based access

**Outcome:** hotel operations can be managed through secure role-specific interfaces.

Roles:
- **Super Admin:** system-wide configuration, administrators, hotel branding, and access governance.
- **Admin:** hotel operations, rooms, rates, menus, services, reservations, and staff accounts.
- **Reception:** reservations, guest records, check-in/check-out, and guest-service requests.
- **Guest:** permitted reservation and guest-service actions.

Acceptance:
- Authorization is enforced by backend policies.
- Each role sees only permitted operations and records.
- Sensitive administrative actions are audited.
- Account lifecycle and session security are documented and tested.

## Phase 6 — Quality, launch, and operations

**Outcome:** a production-ready, supportable platform.

Scope:
- Unit, integration, and end-to-end test coverage.
- Accessibility review and responsive browser checks.
- Security review, dependency checks, and safe configuration.
- Performance optimization and SEO.
- Deployment, HTTPS, backups, monitoring, and recovery documentation.
- Staff handover and operating procedures.

Acceptance:
- Critical guest and staff journeys pass end-to-end tests.
- No known critical security or accessibility blockers remain.
- Deployment and recovery procedures are documented.
- Production configuration contains no committed secrets.

## Current execution

Start with Phase 1, then move directly into Phase 2. Keep backend-dependent work in the later phases until the public website design and frontend foundation are in place.
