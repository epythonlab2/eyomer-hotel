# Reservation workflow

## Guest-facing request form

The public website collects:

- Guest name, email and phone number
- Preferred room category
- Check-in and check-out dates
- Arrival time
- Adult and child counts
- Airport transfer enquiry
- Additional guest notes

The form validates required fields, prevents past check-in dates in the browser, and rejects a check-out date that is not later than check-in.

## Current submission behaviour

The current frontend prepares a structured email to `reservation@eyomerhotel.com` and opens the guest's default email application. The guest must send that email. The UI explicitly states that this is a request, not a confirmed reservation, and does not request payment.

This is an interim contact flow, not a complete reservation system. It does not persist requests, check live room availability, generate reservation references, send notifications automatically, or provide a staff review screen.

## Required next implementation

The complete reservation workflow still needs a backend and staff interface:

1. Persist reservation requests and generate unique references.
2. Validate dates and guest counts on the server.
3. Check room inventory and prevent overlapping confirmed bookings using database-safe transaction rules.
4. Support pending, confirmed, declined and cancelled states with an audit trail.
5. Provide a staff review queue and confirmation workflow, protected by the role-based access control delivered in the administration phase.
6. Notify guests and staff of request and status changes.
7. Keep payment out of the reservation flow.

No reservation should be presented as confirmed until an authorized hotel staff member confirms it.
