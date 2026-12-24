# Pankh

The home page keeps Pankh’s Geist typography, warm neutrals and purple and mint palette. `/services` lists every service, and each has its own page at `/services/<slug>` that you can link to in a proposal. `/sample-project` shows a made-up first project from scope to handover.

## Local setup

Use Node 22 and npm. Run `npm ci`, `npm run db:generate` and `npm run dev`. The default development port is 3000. Prisma generation creates the existing client without changing the database. The contact route does not use Prisma.

Run `npm run build` and `npm start` to check the standalone production build. The build copies static files and public assets using Node on Windows and Linux. The standalone WebSocket demos under examples have separate dependencies and are outside the website TypeScript check.

## Launch configuration

- Set the server environment variable `PANKH_INBOX_ORIGIN` to the trusted origin of the existing portfolio Express API. For local development with that API on the same machine, use `http://127.0.0.1:5001`. Production needs a reachable inbox with persistent storage. Keep the API private and restrict admin access.
- The website validates inquiries at `/api/contact` and forwards only the form fields to the inbox. It expects a successful response with a message ID. If delivery cannot be confirmed, the form keeps the draft and offers an email link. Scheduling is by follow-up, with no calendar reservation.
- Set `NEXT_PUBLIC_SITE_URL` to the live address, such as `https://example.com`, before building. The sitemap stays empty and link previews use the wrong address without it.
- Optional build settings are `NEXT_PUBLIC_LINKEDIN_URL` for the verified company profile and `NEXT_PUBLIC_NEWSLETTER_URL` for a subscription endpoint that accepts a form POST with the field `email`. Both controls are hidden when unset.
- Confirm the original metrics, service coverage, contact details, response times and budget ranges with Pankh before release. Add approved legal links when available.

## Content

The components in `src/components/pankh` own the page content. Edit the scenarios in `workflows.tsx` and the illustrative projects in `work.tsx` and `project-preview.tsx`. These use local sample data only. Approval and stop actions never invoke third-party systems. Replace examples with approved client material before making performance claims.

Edit the 21 services in `service-data.ts` and the parts only their pages use (search title and description, example, what the client provides, related services) in `service-pages.ts`. A new service needs an entry in both. The three-question project finder is in `first-project-data.ts`; keep each answer pointing at a real service slug. If you change the finance demo in `workflows.tsx`, update the amounts in `src/app/sample-project/page.tsx`. Edit industries in `industry-data.ts`, and add a `fact` only when you have a source to link. Figures in `why.tsx` come from the Deloitte report linked there.

The searchable directory uses `tools.ts` and the local artwork in `public/tools`. See `public/tools/credits.txt` for attribution. The four process steps are in `process.tsx`.

## Review checklist

1. Run each workflow, including stopping before a write and replaying it.
2. Filter projects and expand their implementation notes. Search for a tool and inspect its capabilities.
3. Answer the project finder’s three questions and check that the contact form fills in. Confirm the mobile menu reaches each section.
4. Use an isolated test inbox to verify validation, delivery and the unavailable-inbox fallback. Do not submit test inquiries to a customer inbox.
