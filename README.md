# PDM Platform Prototype

**Police Detail Management Platform** — a self-contained, front-end prototype for tracking police-detail work in utility / vegetation-management operations (line-clearance crews that hire police officers for traffic control).

It is a single-page web app with **no backend and no build step** — open the HTML file and it runs. All data lives in memory, so a page refresh resets the demo to its seed state.

## Features

- **Role-based sign in** — four roles, each with its own dashboard, navigation, and permissions:
  - **General Foreman** — create work entries, track hours, submit location-based work logs.
  - **Arborist** — verify work submissions auto-assigned to their locations.
  - **Vendor Biller** — create invoices from verified records and run reconciliation.
  - **NG Detail Admin** — review reconciled invoices, approve / release / complete payments, and administer users.
- **Work-hour tracking** — single-day, multi-day, and lump-sum entries with auto-calculated totals.
- **Location-driven assignment** — work is auto-routed to the Arborist assigned to the selected location (State → Region → Zone → Location hierarchy).
- **Invoice workflow** — Create → Reconcile (hours / location / date / personnel checks) → Submit for Payment → Approve → Release → Paid.
- **User administration** — view/manage master users, toggle status, and view/update passwords.
- **Map module** — faux Google-Maps pin layer wired to the location master.
- **Immutable activity timeline** — every action records user, role, location, time, IP, and old/new values.
- **Notifications & report export stubs**, plus a light/dark theme.

## Demo logins

| Role            | Username  | Password       |
| --------------- | --------- | -------------- |
| General Foreman | `foreman` | `Foreman@123`  |
| Arborist        | `arborist`| `Arborist@123` |
| Vendor Biller   | `biller`  | `Biller@123`   |
| NG Detail Admin | `admin`   | `Admin@123`    |

Forgot-password flow uses a fixed prototype OTP: `246810`.

## Files

| File                  | Purpose                                                                 |
| --------------------- | ----------------------------------------------------------------------- |
| `index (2).html`      | App shell — mounts `#app` and loads the CSS + JS.                        |
| `app.js`              | All application logic, views, and in-memory seed data.                  |
| `styles.css`          | Theme, layout, components (cards, kanban, tables, modals, map).         |
| `database-schema.sql` | Intended PostgreSQL data model (reference only — not wired to the app). |

## Running locally

No dependencies or build required:

1. Open `index (2).html` directly in a browser, **or**
2. Serve the folder (recommended) for a clean local URL:

   ```bash
   python -m http.server 8080
   # then open http://localhost:8080/index%20(2).html
   ```

## Notes

- This is a **prototype**: state is in-memory, and passwords/OTP are stored in plain JavaScript. It is not production-ready.
- The SQL schema (`database-schema.sql`) describes the intended production model but is not currently connected to the front end.
