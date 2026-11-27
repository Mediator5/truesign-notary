# TrueSign Notary

Concept website for a mobile notary business. It is built to generate same-day bookings through trust signals, service-area pages, click-to-call buttons and a short three-step booking form.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis smooth scroll · Nodemailer

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your SMTP details
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

The site deploys to Vercel, Netlify or any Node host without changes. Add the variables from `.env.example` in your host's environment settings.

## Email delivery

Both forms post to API routes that send email through SMTP:

| Form | Route | Sent to | Auto-reply |
| --- | --- | --- | --- |
| Booking (`/book`) | `src/app/api/book/route.ts` | `MAIL_TO` (default `info@domainname.com`) | Confirmation copy to the client |
| Contact (`/contact`) | `src/app/api/contact/route.ts` | `MAIL_TO` (default `info@domainname.com`) | Acknowledgement to the sender |

Every business notification sets `Reply-To` to the client's address, so replying from your inbox reaches them directly. The routes include server-side validation, a hidden honeypot field against spam bots, and a basic rate limit.

Set these variables in `.env.local` (local) or your hosting dashboard (production):

```
MAIL_TO=info@domainname.com
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=info@domainname.com
SMTP_PASS=your-password-or-app-password
MAIL_FROM="TrueSign Notary <info@domainname.com>"
```

Without SMTP settings, development mode prints each email to the terminal so the forms can still be tested. In production, the forms show an error asking visitors to call instead.

**Provider notes:** Google Workspace uses `smtp.gmail.com` with an app password. Microsoft 365 uses `smtp.office365.com`, port 587, `SMTP_SECURE=false`. SendGrid, Mailgun, Amazon SES, Resend and Zoho all provide SMTP credentials that work the same way.

## Editing content

| What | File |
| --- | --- |
| Phone, email, hours, region, nav, stats, trust badges | `src/lib/site.ts` |
| Services, steps, service areas, pricing, testimonials, FAQs | `src/lib/content.ts` |
| Photography (Unsplash ids and alt text) | `src/lib/images.ts` |
| Colors and fonts | `src/app/globals.css` (`@theme` block) |

### Before launch, replace these placeholders

- Phone number `(404) 555-0142` (a reserved fictional number) in `src/lib/site.ts`
- Statistics (signings completed, rating, etc.) in `src/lib/site.ts`
- Service area cities and travel zones (currently Atlanta metro)
- Prices and add-on fees in `src/lib/content.ts` and `src/app/pricing/page.tsx`
- **Testimonials:** the three reviews are samples and are labeled as such on the page. Replace them with verified client reviews and remove the notice in `src/components/Testimonials.tsx`
- Team names and photos in `src/app/about/page.tsx`
- Insurance and certification claims in the trust marquee

## Pages

`/` home · `/services` · `/service-areas` · `/pricing` · `/about` · `/faq` · `/book` · `/contact`, plus `sitemap.xml`, `robots.txt`, a custom 404 page, and LocalBusiness/FAQ structured data for search engines.

## Motion effects

All animation lives in `src/components/motion/` and respects the visitor's reduced-motion setting:

- `SplitText`: word-by-word masked headline reveals
- `Reveal`, `Stagger`: fade/blur-up on scroll
- `Parallax`, `ImageReveal`: scroll-linked parallax and clip-path image unmasking
- `CountUp`: animated statistics
- `Magnetic`: magnetic hover on primary buttons
- Pinned horizontal-scroll services gallery and sticky "How it works" section on the home page
- Lenis smooth scrolling (`src/components/SmoothScroll.tsx`)

## Photography

Images are served from [Unsplash](https://unsplash.com) under the Unsplash License. To swap one, change its `id` in `src/lib/images.ts` (the part after `photo-` in an `images.unsplash.com` URL).
