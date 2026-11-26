# xyzroot storefront plan

## Product
A focused storefront owned by **xyzroot** for two custom-build services: Custom App and Custom Website. The home page makes the owner identity explicit, compares the offers, lets visitors choose a service, and opens a checkout request with only Credit card and BTC as payment choices.

## Implementation approach
- React/Vite single-page experience in `client/src/pages/Home.tsx`.
- Local UI state for product selection, checkout drawer/modal, payment method, and contact message flow.
- No invented merchant credentials, wallet address, or payment processor claim. The UI exposes a transparent handoff: credit-card requests are marked as requiring xyzroot’s secure payment link, and BTC requests ask xyzroot for a fresh invoice/address.
- Existing Express server health and tRPC plumbing remain intact. `public/manus-routes.json` declares the home route for the Webdev runtime.
- App metadata is kept in root `app.config.ts`.

## Project structure
- `client/src/pages/Home.tsx`: storefront content and interactive checkout/contact flows.
- `client/src/index.css`: Copper Terminal visual system, responsive layout, overlays, cards, and form styling.
- `client/public/manus-routes.json`: route manifest for `/`.
- `app.config.ts`: platform logo metadata.
- `TODO.md`: requirement traceability and delivery status.

## Design direction
Three directions considered:
1. **Obsidian Signal** — high-contrast black with electric lime, builder-oriented and sharp. Probability 0.06.
2. **Copper Terminal** — warm industrial charcoal with oxidized orange, terminal/studio tooling, personal and trustworthy. Probability 0.82. **Selected.**
3. **Ultraviolet Ledger** — midnight commerce with violet highlights and glassy surfaces. Probability 0.04.

### Design Movement
Warm industrial interface inspired by terminal windows, studio tools, and copper hardware, with an editorial workbench rather than a generic SaaS grid.

### Core Principles
- Make ownership and trust visible before selling.
- Treat service packages like physical work orders: scoped, legible, and tangible.
- Use restrained contrast: charcoal for focus, paper-white for readability, oxidized copper for action.
- Keep payment choices narrow and explicit.

### Color Philosophy
Deep charcoal anchors the experience like a workshop bench. Soft bone surfaces feel like a printed spec sheet. Oxidized orange is the ownable signal color: it reads as craft, energy, and a human operator rather than a faceless marketplace.

### Layout Paradigm
Asymmetric editorial composition: an instrument-panel header, a large split hero with a live “owner signal,” then two offset work-order cards. Checkout opens as a right-side workbench panel rather than a generic centered dialog.

### Signature Elements
- Monospace serial labels and microcopy such as `ORDER / 001`.
- Copper-orange “live” status dot and owner badge.
- Thin ruled dividers and terminal-like status lines.

### Interaction Philosophy
Actions should feel like placing a real work order: choose a service, see the starting investment, select one allowed payment rail, and request the next secure step. Every payment action reinforces that xyzroot is the person to message.

### Animation
Use short, functional transitions only: cards lift 2px on hover, status dots pulse softly, and the checkout panel slides in from the right. Avoid looping decoration and motion that competes with the order details.

### Typography System
Use `IBM Plex Mono` for labels, metadata, price, and owner handle. Use `Inter` as the readable sans-serif for body copy and buttons. Headlines are compact and weighty rather than oversized.

### Brand Essence
**Positioning:** direct access to a builder for custom digital products, without a marketplace layer. **Personality:** grounded, exacting, available.

### Brand Voice
Direct, specific, human. Example lines: “Bring the rough idea. Leave with a build plan.” and “You’re talking to xyzroot — not a lead form.”

### Wordmark & Logo
A compact `xyzroot_` wordmark with an underscore cursor mark, paired with a copper status dot. It is a custom mark concept, not plain default text.

### Signature Brand Color
Oxidized copper `#D97941`.
