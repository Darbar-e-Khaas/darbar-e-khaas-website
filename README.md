# Darbar-E-Khaas — Premium Catering Website + Admin CMS

Marketing website with a full content management panel for **Darbar-E-Khaas — Premium Catering & Luxury Events** (Karachi). Visitors browse the menu, services, gallery and send booking inquiries; admins manage all content from `/admin`.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **MongoDB + Mongoose** and **Cloudinary**.

## Features

### Public Website
- Royal maroon / gold / cream design derived from the business card, with a custom emblem and Mughal pattern accents
- Home: hero, stats, about, services, menu highlights (Chef's Picks + category tabs), gallery mosaic, testimonials, CTA banner
- Menu page: category tabs, item cards, optional prices controlled from Admin Settings
- Services page: 8 services with images, descriptions and feature lists
- Gallery page: filterable by event type with lightbox
- About page: story, values and stats
- Contact page: booking inquiry form (saves leads to MongoDB), direct call, WhatsApp deep links, map, socials
- Floating WhatsApp button with pre-filled message
- SEO: metadata from settings, LocalBusiness JSON-LD, `sitemap.xml`, `robots.txt` (admin disallowed)
- Fully responsive, mobile navigation
- Premium motion: Lenis smooth scrolling, GSAP ScrollTrigger reveals, hero word-by-word clip animation, parallax images, animated counters, infinite marquee strip, 3D tilt cards with cursor spotlight, magnetic buttons, scroll progress bar, animated page heroes and mobile menu (all respect `prefers-reduced-motion`)
- Rounded modern UI: pill buttons, rounded-2xl/3xl cards, images and modals

### Admin CMS (`/admin`)
- Login with secure httpOnly JWT cookie (bcrypt password hashing, login rate limiting)
- Dashboard: counts for inquiries, menu items, services, gallery, testimonials + recent inquiries
- Inquiries: filter by status, update status (New / Contacted / Confirmed / Cancelled), call / WhatsApp links, delete
- **Feedback**: separate tab showing feedback submitted through the standalone Feedback Portal, with attachment previews, status (New / Reviewed / Resolved), email reply and delete (also removes Cloudinary attachments)
- Menu Manager: categories + items CRUD, image upload, featured / available flags, sort order
- Services: CRUD with features list and image upload
- Gallery: multi-image upload to Cloudinary, captions, event types, featured flag, edit/delete (deletes Cloudinary asset too)
- Testimonials: CRUD with approval and rating
- Website Content: hero, about, stats, section headings, bottom CTA text and images
- Site Settings: brand, contact info, WhatsApp, social links, map embed, SEO, analytics, **Show Prices toggle**, currency
- Change admin password

### Menu Price Toggle
`Admin → Settings → Menu Pricing → Show Prices on Website`

- **ON** — prices are displayed on the home page menu and the menu page.
- **OFF** — all prices are hidden; visitors are prompted to contact for a custom quote.

This setting is stored in MongoDB (`settings.showPrices`) and the public website updates immediately on the next request.

## Feedback Portal (Separate Vercel App)

A standalone feedback form lives in the sibling folder `../darbar-e-khaas-feedback`. It is a separate Next.js project that can be deployed to Vercel independently.

- Visitors submit feedback with name, email, phone, category, subject, message, optional 1–5 star rating and multiple file/image attachments.
- Files upload directly from the browser to Cloudinary using signed requests (`/api/upload-signature`), so large files bypass Vercel's request body limit.
- Feedback entries are stored in the same MongoDB collection `feedbacks` and appear in **Admin → Feedback** in this CMS.
- Email notifications are sent via [Resend](https://resend.com) when `RESEND_API_KEY` is configured in the feedback portal's env. Without it, feedback is still saved and visible in the CMS.
- See `../darbar-e-khaas-feedback/README.md` for its env variables and Vercel deployment steps.

Required on the feedback portal (not this app): `RESEND_API_KEY`, `FEEDBACK_NOTIFY_EMAIL`, `FEEDBACK_FROM_EMAIL` in addition to the same MongoDB and Cloudinary credentials.

## Tech Stack

- Next.js 15.5, React 19, TypeScript
- Tailwind CSS 3, GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion, lucide-react
- MongoDB Atlas + Mongoose
- Cloudinary (server-side uploads + asset cleanup)
- Zod validation, jose (JWT), bcryptjs

## Getting Started

```bash
npm install
cp .env.example .env.local
# Fill in the values in .env.local (see below)
npm run seed
npm run dev
```

- Public website: http://localhost:3000
- Admin panel: http://localhost:3000/admin/login

> `npm run dev` forces `NODE_ENV=development` via `scripts/dev.mjs`. This avoids an Edge middleware error (`Code generation from strings disallowed`) that happens if your shell environment has `NODE_ENV=production` set when running `next dev`.

### Environment Variables (`.env.local`)

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `MONGODB_DB` | Database name (optional override, e.g. `darbar_e_khaas`) |
| `JWT_SECRET` | Long random string used to sign admin session tokens |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NAME` | Used by `npm run seed` to create/update the admin user |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Cloudinary API credentials |

> `JWT_SECRET` must be present at build time as well as runtime (middleware runs on the edge runtime).

### Seeding

```bash
npm run seed
```

The seed script is safe to re-run:
- Creates or updates the admin user from `ADMIN_EMAIL` / `ADMIN_PASSWORD`
- Seeds site settings, homepage content, menu categories/items, services, gallery placeholders and sample testimonials only if those collections are empty (existing content is preserved)
- `ADMIN_PASSWORD` is applied on every run to reset the admin password if needed

Default admin login (if not set in `.env.local`): `admin@darbarekhaas.pk` / `Admin@12345` — change it from **Admin → Settings → Change Admin Password**.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run typecheck` | TypeScript check |
| `npm run seed` | Seed MongoDB and admin user |

## Cloudinary

- Uploads go through `POST /api/admin/upload` (authenticated), which streams the file to Cloudinary.
- Folders: `darbar-e-khaas/menu`, `darbar-e-khaas/gallery`, `darbar-e-khaas/services`, `darbar-e-khaas/content`, `darbar-e-khaas/general`.
- Image limit: 10 MB, image MIME types only.
- Deleting menu items, services or gallery images also destroys the stored `public_id` from Cloudinary.
- The Cloudinary API key must have upload/create permission (an unrestricted key). Restricted keys without `create` return `403 ... missing permissions (actions=["create"])`.
- Demo images in `public/images/` are local placeholder photos; replace them from the admin panel (uploads are stored on Cloudinary).

## Project Structure

```
app/
  (public)/            Public pages (home, menu, services, gallery, about, contact)
  admin/login/         Admin login page
  admin/(dashboard)/   Protected admin pages (dashboard, inquiries, menu, services, gallery, testimonials, content, settings)
  api/inquiries/       Public booking form endpoint
  api/admin/           Protected CMS endpoints (auth, CRUD, upload, stats, password)
components/            Public + admin UI components
lib/                   DB, models, auth/JWT, Cloudinary, validators, defaults, data mappers
scripts/seed.mjs       MongoDB seeder
public/images/         Local placeholder images
middleware.ts          Protects /admin and /api/admin
```

## Deployment (Vercel)

1. Push the project to GitHub and import it in Vercel.
2. Add all `.env.local` variables to Vercel Project Settings → Environment Variables (set them for Production/Preview/Development before building).
3. In MongoDB Atlas → Network Access, allow connections from Vercel (e.g. `0.0.0.0/0`).
4. Deploy and run `npm run seed` once against the production database (locally with the same env, or via any Node environment).
5. Add domains in Vercel → Project → Settings → Domains:
   - Website project: `darbarekhaas.app` (primary) and `www.darbarekhaas.app` (set to redirect to the primary)
   - Feedback project: `feedback.darbarekhaas.app`
   - In Cloudflare DNS for `darbarekhaas.app` add the exact records shown by Vercel. Standard records (DNS-only / grey cloud):
     - `A` `@` → `76.76.21.21` (or the A value Vercel shows)
     - `CNAME` `www` → `cname.vercel-dns.com`
     - `CNAME` `feedback` → `cname.vercel-dns.com`
   - If using Cloudflare proxy (orange cloud), set SSL/TLS mode to **Full (strict)**. DNS-only is the simplest option for Vercel verification.
6. Deploy `../darbar-e-khaas-feedback` as its own Vercel project with its own env vars (same MongoDB/Cloudinary + Resend email settings), then assign `feedback.darbarekhaas.app` to it.

## Notes / Content Checklist

- Confirm business card contact details before launch — the card shows two different emails (`bookings@darbarekhaas.pk`, `darbarekhaas.khi@gmail.com`) and two different second numbers (`0315 2813340`, `+92 315 2813331`). Update them in **Settings**.
- Sample testimonials are seeded for demo purposes; edit or delete them in **Testimonials**.
- All menu prices in the seed data are placeholder amounts — update them in **Menu**.
- The gallery/menu placeholder images can be replaced with real event photos via Cloudinary uploads.
