# Safe Batch (VendorTrust)

Bulk NAFDAC product verification app built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## What Is Implemented So Far

- Bulk input for NAFDAC numbers (comma/newline separated).
- Batch verification workflow from the UI.
- Results table with:
  - product name
  - manufacturer
  - registration number
  - expiry status
  - verification status
- Failed lookups now show API error details on screen (`errorCode` + `errorMessage`).
- Server-side API proxy to avoid browser CORS issues and hide API key from client code.

## Architecture Notes

- Client UI calls local route: `GET /api/verify/[nafdac]`
- Next.js route handler forwards request to upstream API (`api.9jacheckr.xyz`) with `x-api-key`.
- `app/verifytrust.tsx` maps upstream responses into the `NafdacProduct` model used by the table.

Key files:
- `app/VendorTrust.tsx` - main UI and table rendering.
- `app/verifytrust.tsx` - client-side verification service and response mapping.
- `app/api/verify/[nafdac]/route.ts` - server proxy route.
- `app/types.ts` - shared types.

## Requirements

- Node.js `>= 20.9.0` (required by Next.js 16).
- npm (or equivalent package manager).

## Environment Variables

Create `.env.local` in project root:

```bash
NAFDAC_API_KEY=your_real_api_key
```

You can bootstrap from:

```bash
cp .env.example .env.local
```

Important:
- Restart the dev server after changing `.env.local`.
- Without `NAFDAC_API_KEY`, the app returns:
  - `500 { ok: false, error: "Missing NAFDAC_API_KEY environment variable." }`

## Local Development

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Available Scripts

- `npm run dev` - run dev server.
- `npm run build` - create production build.
- `npm run start` - start production server.
- `npm run lint` - run ESLint.

## Current Error Handling Behavior

- Product not found responses are shown inline in the table.
- Example displayed error:
  - `NOT_FOUND: Product not found for this NAFDAC number`
- Network/unexpected failures are mapped to failed rows with a fallback error message.

## Next Improvements (Optional)

- Add top-level batch summary banner (success/failure counts).
- Add CSV/PDF export implementation.
- Add input validation for NAFDAC number format before submit.
- Add automated tests for route handler and result mapping.
