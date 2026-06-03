# Agent Instruction — Apply Real Logic

Proceed with real logic integration.

Do not treat previous UI mock files as final product logic.

## Scope

Add database-backed CardFlow logic:

- Prisma + SQLite
- Card CRUD
- Public card route
- QR SVG generation
- NFC URL writer
- VCF generation
- Analytics event tracking
- Dashboard pages reading real DB data

## Do not add yet

- Auth
- Payments
- Supabase
- Team permissions
- Production deployment config
- Rocket/New preview files

## Apply sequence

1. Copy files from this pack.
2. Install:
   - `npm install @prisma/client qrcode`
   - `npm install -D prisma @types/qrcode`
3. Copy `.env.example` to `.env`.
4. Run:
   - `npx prisma generate`
   - `npx prisma migrate dev --name init_cardflow_real_logic`
5. Run:
   - `npm run lint`
   - `npm run build`
6. Manually test:
   - `/dashboard/cards/new`
   - `/dashboard/cards`
   - `/c/[slug]`
   - `/dashboard/qr`
   - `/dashboard/nfc`
   - `/dashboard/analytics`

## Required proof

Report exact terminal output for migration, lint, build, and manual URL checks.
