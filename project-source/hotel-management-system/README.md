# Hotel management system

Oracle SQL/PL/SQL starter for guests, employees, rooms, reservations, and cancellation records.

## Run

On Oracle Database 19c or newer, run `schema.sql`, then `hotel_api.sql` in SQL*Plus or SQLcl. `smoke_test.sql` creates a sample guest, room, and reservation and demonstrates cancellation. Run it in a disposable development schema.

This is a small educational database example. It has no authentication, payment processing, privacy controls, web/API layer, or production booking concurrency policy. Add those and review security, legal, and operational requirements before real deployment.

