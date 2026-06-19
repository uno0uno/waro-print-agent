# WARO Print Agent

WARO Print Agent is the planned local printing bridge for WARO Colombia POS
installations that need reliable thermal receipt and kitchen ticket printing.

This repository is publicly visible for transparency and collaboration, but it
is not open source. See [LICENSE.md](./LICENSE.md) for the WARO Colombia
Source-Available Proprietary License.

## Goal

The agent will run on the restaurant computer and expose a local-only HTTP API
that WARO can call from the browser:

```text
WARO Web -> http://127.0.0.1:17891 -> WARO Print Agent -> thermal printer
```

This avoids relying on browser print dialogs for ESC/POS printers and gives
WARO one controlled place to handle paper width, receipt formatting, kitchen
commands, printer discovery, and diagnostics.

## Intended v1 Scope

- `GET /health` for WARO Web to detect whether the local agent is running.
- `POST /print/receipt` for customer receipts and invoices.
- `POST /print/kitchen` for kitchen/bar command tickets.
- Localhost-only access by default.
- Simple printer configuration for the current machine.
- WARO Web fallback to browser printing when the agent is unavailable.

## Out of Scope for Initial Bootstrap

- Full printing implementation.
- Windows installer or service registration.
- Auto-update.
- Tray UI.
- WARO Web or API integration.
- QZ Tray integration.

## Development

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

Default local URL:

```text
http://127.0.0.1:17891/health
```

## Security Notes

The agent must stay local-only unless explicitly changed in a future reviewed
issue. Future print endpoints should reject non-local origins and avoid storing
secrets, customer data, certificates, or production credentials.
