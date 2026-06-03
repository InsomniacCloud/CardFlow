# CardFlow Real Logic Pack

## What this pack adds

This is **not mock UI** and **not a Rocket/New preview export**.

It adds real local working logic:

- Prisma database schema
- SQLite local database
- card CRUD API
- card create/edit pages
- public card route `/c/[slug]`
- public card view tracking
- QR SVG generation
- NFC URL writer page
- VCF download route
- link-click tracking and redirect
- analytics overview and recent activity routes
- dashboard pages reading from the database

## Important limitation

This pack intentionally does **not** add auth yet.

It uses a single local owner user from environment variables:

```env
CARDFLOW_OWNER_EMAIL="owner@cardflow.local"
CARDFLOW_OWNER_NAME="CardFlow Owner"
```

That makes it real working local logic, but not a secure multi-user SaaS yet.

Auth should be the next phase after this logic is verified.

---

## Apply order

Apply to:

```txt
G:\Developments\36_Cardflow
```

### 1. Copy files

Copy all folders from this pack into the project root.

### 2. Install dependencies

```bash
npm install @prisma/client qrcode
npm install -D prisma @types/qrcode
```

### 3. Create env file

Copy:

```txt
.env.example
```

to:

```txt
.env
```

### 4. Generate and migrate database

```bash
npx prisma generate
npx prisma migrate dev --name init_cardflow_real_logic
```

### 5. Start app

```bash
npm run dev
```

---

## Manual validation

### Create card

Open:

```txt
http://localhost:3000/dashboard/cards/new
```

Create a card with:

```txt
fullName: Pravesh Pandey
slug: pravesh
website: https://letterblack.ae
```

### Verify public card

Open:

```txt
http://localhost:3000/c/pravesh
```

This should create a `DIRECT_OPEN` event.

### Verify QR

Open:

```txt
http://localhost:3000/dashboard/qr
```

Then open the QR SVG. Scanning/opening the QR URL should use:

```txt
/c/pravesh?source=qr
```

This creates a `QR_SCAN` event.

### Verify NFC

Open:

```txt
http://localhost:3000/dashboard/nfc
```

Copy/write:

```txt
/c/pravesh?source=nfc
```

Opening that URL creates an `NFC_TAP` event.

### Verify VCF

Open public card and click:

```txt
Save Contact
```

This downloads a `.vcf` file and creates a `VCF_DOWNLOAD` event.

### Verify analytics

Open:

```txt
http://localhost:3000/dashboard/analytics
```

You should see real event counts.

---

## Required final checks

Run:

```bash
npm run lint
npm run build
```

Also verify archived preview files remain out of root:

```powershell
powershell -NoProfile -Command "Set-Location 'G:\Developments\36_Cardflow'; Write-Output ('HTML:' + (Test-Path 'CardFlow — Smart Digital Business Cards with NFC & Analytics.html')); Write-Output ('FILES:' + (Test-Path 'CardFlow — Smart Digital Business Cards with NFC & Analytics_files')); Write-Output ('SHELL:' + (Test-Path 'cardflow-dashboard-shell.html'));"
```

Expected:

```txt
HTML:False
FILES:False
SHELL:False
```

---

## Agent report required

After applying, report:

1. `git status --short`
2. files created/modified
3. `package.json` dependency/script changes
4. Prisma migration result
5. `npm run lint` result
6. `npm run build` result
7. manual test result:
   - card create
   - public card view
   - QR URL
   - NFC URL
   - VCF download
   - analytics event count
8. confirm preview files remain archived only under `_archive/cardflow-preview-export/`
