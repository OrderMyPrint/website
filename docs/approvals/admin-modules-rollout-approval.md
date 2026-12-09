# Approval — remaining admin modules rollout

| | |
|---|---|
| Date | 2026-11-10 |
| Approved by | Director (in chat) |

Director's request: "complete the other admin modules". Answers to the rollout questions:
- **Production database:** "Yes, migrate as each ships" — each module's additive migration is applied to Neon production right before its deploy, followed by a health check.
- **Production & QC before artwork review exists:** "Build with manual start" — staff start a production job from a paid order and record that artwork was checked outside the system, until AD-ART (needs D-05 file storage) is built.

Still blocked on decisions (not built): Artwork review (D-05 file storage), Invoices (GSTIN / legal entity, D-28 GST confirmation).

## Delivery — Overview, Order map & flow, Reports, Settings (2026-12-09)

- API: omp-api `3bd0cda` — `GET /admin/dashboard`, `GET /admin/order-flow`, `GET /admin/reports`, `GET /admin/reports/orders.csv`, `GET /admin/settings`, `PUT /admin/settings/business`. Migration `business_settings` applied to Neon production before the deploy.
- Admin: omp-admin `109753b` — the four sidebar items now open real screens (AD-DASH-01, AD-MAP-01, AD-RPT-01, AD-SET-01).
- Tests: 8 new API tests; full API suite 119 passed; admin type check, format check and tests pass. Endpoints checked against the local API through the admin proxy.

Built as designed, with these differences (all waiting on open decisions, nothing invented):

| Screen | Difference from the Figma frame | Why |
|---|---|---|
| AD-DASH-01 | No "Artwork to review" card or artwork queue; a "Production now" card instead. "Quotes to action" and "Awaiting payment" show the oldest one's age instead of SLA counts. Revenue card is "Paid this month incl. GST" with refunds. The order-map widget is a "Where active orders are going" list by state. | Artwork review needs file storage (D-05); no SLA hours have been set by the business; map needs D-27 |
| AD-MAP-01 | No map. The pipeline strip, "By state", exceptions (orders on hold) and the period / product filters are built; a panel explains the map waits on D-27. "Artwork review" stage left out. | D-27 map provider and PIN-code geocoding; D-05 |
| AD-RPT-01 | Date range (India time) and a paid-orders CSV (no names or contact details; each export is in the audit log). "Quote → order" shows quotes accepted of those decided (converting a quote to an order needs D-06). "Artwork first-pass approval" shows "—" until D-05. Added a "Money in" breakdown (items, GST, delivery, refunds, net). | D-06, D-05; GST treatment still to be confirmed by the CA (D-28) |
| AD-SET-01 | Business details (legal name, GSTIN, registered address, grievance officer) are editable — saving asks for the authenticator code and is audited. Sign-in rules are shown read-only as set in the API; SMS provider, DLT IDs, artwork upload limits and notification template editing show which decision they wait on. | D-25 SMS provider, D-05 / D-29 file storage and scanning |

Each Overview widget shows only to staff whose role holds that module's permission (e.g. revenue needs `reports.read`).

Not yet: storefront and invoices reading the business details from Settings (the storefront still shows its placeholders); the visual check of the four screens in the browser (local sign-in for the preview needs the Director, see the chat).
