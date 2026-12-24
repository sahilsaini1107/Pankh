# Pankh

The site keeps Pankh’s one-page layout, Geist typography, warm neutrals and purple and mint palette. The desktop and mobile menus link to sections of the same page.

## Local setup

Use Node 22 and npm. Run `npm ci`, `npm run db:generate` and `npm run dev`. The default development port is 3000. Prisma generation creates the existing client without changing the database. The contact route does not use Prisma.

Run `npm run build` and `npm start` to check the standalone production build. The build copies static files and public assets using Node on Windows and Linux. The standalone WebSocket demos under examples have separate dependencies and are outside the website TypeScript check.

## Launch configuration

- Set the server environment variable `PANKH_INBOX_ORIGIN` to the trusted origin of the existing portfolio Express API. For local development with that API on the same machine, use `http://127.0.0.1:5001`. Production needs a reachable inbox with persistent storage. Keep the API private and restrict admin access.
- The website validates inquiries at `/api/contact` and forwards only the form fields to the inbox. It expects a successful response with a message ID. If delivery cannot be confirmed, the form keeps the draft and offers an email link. Scheduling is by follow-up, with no calendar reservation.
- Optional build settings are `NEXT_PUBLIC_LINKEDIN_URL` for the verified company profile and `NEXT_PUBLIC_NEWSLETTER_URL` for a subscription endpoint that accepts a form POST with the field `email`. Both controls are hidden when unset.
- Confirm the original metrics, service coverage, contact details, response times and budget ranges with Pankh before release. Add approved legal links when available.

## Content

The components in `src/components/pankh` own the page content. Edit the scenarios in `workflows.tsx` and the illustrative projects in `work.tsx` and `project-preview.tsx`. These use local sample data only. Approval and stop actions never invoke third-party systems. Replace examples with approved client material before making performance claims.

The searchable directory uses `tools.ts` and the local artwork in `public/tools`. See `public/tools/credits.txt` for attribution. The technology categories, service descriptions and nine process steps remain editable in their respective components.

## Review checklist

1. Run each workflow, including stopping before a write and replaying it.
2. Filter projects and expand their implementation notes. Search for a tool and inspect its capabilities.
3. Step through the timeline and confirm the mobile menu reaches each section.
4. Use an isolated test inbox to verify validation, delivery and the unavailable-inbox fallback. Do not submit test inquiries to a customer inbox.
