# The Grounds by Aldar — Landing Page (`the-grounds-nextjs`)

Static Next.js marketing landing page (`the-grounds-by-aldar-nextjs`) for **The Grounds by Aldar** by FS Real Estate Advisory.

> **Scope & Workflow:**
> - Static frontend only (no local database or custom backend).
> - Lead forms send submissions to external webhooks configured in `src/data/groundsData.ts` (`N8N_WEBHOOK_URL` and `WEBHOOK_URL`).
> - All SEO, marketing, copy, media, and UI updates are kept inside `the-grounds-nextjs/`.
> - Every update made from a prompt is logged in the **Changelog** section below.

---

## Running Locally

```bash
cd the-grounds-nextjs
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

Available scripts in `package.json`:
- `npm run dev` — Start development server (`next dev`)
- `npm run build` — Production build (`next build`)
- `npm run start` — Start production server (`next start`)
- `npm run lint` — Run ESLint (`next lint`)

---

## Key Project Files

| File | Purpose |
| :--- | :--- |
| `src/lib/siteUrl.ts` | Dynamic domain/origin resolver (`NEXT_PUBLIC_SITE_URL` -> request headers -> Vercel URL -> `http://localhost:3000`) |
| `src/lib/phoneUtils.ts` | Global country list (`libphonenumber-js/max`), geo-IP + timezone country auto-detection, dynamic placeholders, and per-country phone validation |
| `src/app/layout.tsx` | Shared `<head>` tracking tags (Google Tag `AW-17236431031` + `G-4SHHP4WMGN`, Meta Pixel `4351367071769310`, Microsoft Clarity `zmr8xk6i29`, domain verification; GTM removed) and default SEO metadata |
| `src/app/page.tsx` | Server entry exporting dynamic SEO `metadata` (title, description, `index, follow`, `googlebot`, dynamic `canonical`) and rendering `GroundsLandingClient` |
| `src/components/GroundsLandingClient.tsx` | Main landing page interactive UI, hero, sections, mobile header/carousel, modals, and footer |
| `src/app/sitemap.ts` | Dynamic `sitemap.xml` route (only `/` indexed, automatically uses active domain) |
| `src/app/robots.ts` | Dynamic `robots.txt` route (`Allow: /`, `Disallow: /thank-you` & `/api/`, dynamic `Sitemap:` URL) |
| `src/data/groundsData.ts` | Static content data (`UNIT_COUNTS_TABLE`, `SOLD_OUT_COMMUNITIES`, `RESALE_KPIS`, `PROJECT_SPECS`, `HOME_TYPES`, `FLOOR_PLAN_CARDS`, `INSIDE_HOME_TABS`, `DRIVE_TIMES`, `FAQS`) and webhook endpoints |
| `src/components/PhoneInputWithCountry.tsx` | Searchable global flag dropdown phone input (`country-flag-icons` + `libphonenumber-js`) with geo auto-detection and dynamic country placeholders |
| `src/components/PriorityQuizCard.tsx` | 3-step priority list quiz card with per-country phone validation and webhook lead submission (redirects to `/thank-you`) |
| `src/components/ThankYouConversions.tsx` | Client conversion tracker firing Google Ads conversion and Meta Pixel `Lead` once on `/thank-you` |
| `src/app/thank-you/page.tsx` | Post-submission thank-you page (`noindex, nofollow` + conversion trigger) |
| `src/components/LegalPageLayout.tsx` | Shared layout wrapper for legal/policy pages |
| `src/app/privacy-policy/page.tsx` | FS Real Estate Advisory Privacy Policy route (`/privacy-policy`) |
| `src/app/terms-conditions/page.tsx` | FS Real Estate Advisory Terms & Conditions route (`/terms-conditions`) |
| `src/app/cookies/page.tsx` | Cookies Policy route (`/cookies`) |
| `src/app/globals.css` | Global styling, animations, carousel scrollbar hiding, and Tailwind configuration |

---

## Changelog

### 2026-12-03 — Standard Text Placeholder on All Phone Inputs
- **Phone Input Placeholder (`src/components/PhoneInputWithCountry.tsx`):** Replaced the country-specific example number placeholder (e.g., `0301 2345678`) with the standard `"WhatsApp / Mobile Number *"` text placeholder across all forms.
- **Files modified:** `src/components/PhoneInputWithCountry.tsx`, `README.md`

### 2026-12-03 — Strict Digits-Only & Country-Based Length Validation on All Forms
- **Country Max-Length Helper (`src/lib/phoneUtils.ts`):** Added `getMaxPhoneDigits(code, currentDigits)` using `libphonenumber-js/max` mobile examples so each country enforces its exact valid national digit cap (accounting for optional leading `0`).
- **Global Digits-Only Phone Input (`src/components/PhoneInputWithCountry.tsx`):** Blocked non-digit keystrokes (`handleKeyDown`, `inputMode="numeric"`, `pattern="[0-9]*"`), stripped non-digits on change/paste (while still auto-detecting `+` prefixed international pastes), and capped length dynamically per selected country across all forms (`PropertyQuizClient`, `PriorityQuizCard`, Document Request, Footer, and Modal).
- **Files modified:** `src/lib/phoneUtils.ts`, `src/components/PhoneInputWithCountry.tsx`, `README.md`

### 2026-12-03 — Mobile 3-Column Table for Athlon Launch Prices
- **Athlon Launch Prices (`src/components/GroundsLandingClient.tsx`):** Updated the `md:hidden` mobile view of *What Aldar charged last time, home by home* to match the reference 3-column table (`HOME TYPE`, `SIZE FROM`, `LAUNCH PRICE FROM`) with `GET DETAILS` under each home type, fitting cleanly on mobile without overflow while keeping the 4-column desktop table unchanged.
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Mobile 2x2 Grid for Athlon Resale KPIs
- **Resale KPI Grid (`src/components/GroundsLandingClient.tsx`):** Updated the *After the sell-out: how Athlon homes are holding up* KPI container to render as a 2-column, 2-row (`grid-cols-2`) grid on mobile with `p-4 sm:p-6` and `text-[24px] sm:text-[32px] whitespace-nowrap` so `AED 4.3M` fits cleanly on one line, while keeping the 4-column desktop layout unchanged.
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Mobile Unit Counts Card Styling Match
- **Unit Counts Mobile Cards (`src/components/GroundsLandingClient.tsx`):** Restyled the `md:hidden` mobile cards for *Five Home Types — Sizes, Plots & Number of Homes* into the clean vertical key-value row layout (`Average size`, `Plot`, `Homes`, `Price` with clickable lock + blurred price) matching the reference structure while preserving the site's fonts and color theme.
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Single-Line Mobile KPI (`AED 2.3B`)
- **Partner Expertise KPI Grid (`src/components/GroundsLandingClient.tsx`):** Adjusted mobile cell padding (`p-4 sm:p-6`) and KPI font sizing (`text-[24px] sm:text-[32px] whitespace-nowrap`) so `AED 2.3B` stays on a single line on mobile screens.
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Mobile Gallery Full-Width Bottom Cards & Community Badges
- **Gallery Layout & Labels (`src/components/GroundsLandingClient.tsx`):** Updated the bottom two gallery cards (`gallery-athlon-bike.jpg` and `gallery-haven-villa.jpg`) to stack full-width (`grid-cols-1 md:grid-cols-2`, `h-[195px] md:h-[230px]`) on mobile, and added the white bottom-left community badges (`THE WILDS`, `ATHLON`, `HAVEN`) across all gallery photos to match the `7dre.com` reference.
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Floor Plans Ground/First & Community Image Switching
- **Floor Plan Assets (`public/images/the-grounds/floorplans/`):** Added separate Ground (`_g.webp`) and First (`_f.webp`) floor plan images for each home type and community (`Haven`, `Athlon`, `The Wilds`) matching the reference layout.
- **Dynamic Floor Plan Switching (`src/data/groundsData.ts`, `src/components/GroundsLandingClient.tsx`):** Updated `FLOOR_PLAN_CARDS` with per-community and per-floor (`Ground` / `First`) image mappings so toggling either `Haven | Athlon | The Wilds` or `Ground | First` updates the floor plan image, badge, and lightbox preview.
- **Files modified:** `src/data/groundsData.ts`, `src/components/GroundsLandingClient.tsx`, `public/images/the-grounds/floorplans/*`, `README.md`

### 2026-12-03 — Mobile Aerial Render Image Top-Space Fix
- **Aerial Render Mobile Crop (`src/components/GroundsLandingClient.tsx`):** Wrapped `aerial-render.jpg` in an `overflow-hidden h-[200px] md:h-[280px]` container with `object-bottom md:object-center scale-[1.03] md:scale-100` so the blank top strip baked into the image is cropped out cleanly on mobile while keeping desktop unchanged.
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Inside an Aldar Home Community Tabs Visual Sync
- **Dynamic Floor Plan & Gallery per Tab (`src/data/groundsData.ts`, `src/components/GroundsLandingClient.tsx`):** Updated `INSIDE_HOME_TABS` (`Haven`, `Athlon`, `The Wilds`) so switching tabs now updates the main floor plan image, top-left badge (`HAVEN · 5 BR GROUND FLOOR · FURNISHED`, `ATHLON · 4 BR VILLA LAYOUT`, `THE WILDS · 4 BR NATURE VILLA`), lightbox zoom preview, exterior photo, and 3 community thumbnails (in addition to the specs card below).
- **Files modified:** `src/data/groundsData.ts`, `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Mobile Gallery Grid Layout
- **Gallery Mobile Responsive Grid (`src/components/GroundsLandingClient.tsx`):** Updated the Gallery section on mobile (`< md`) so row 1 displays a full-width featured image (`col-span-2`), followed by 2-column paired image rows (`grid-cols-2`), with `gallery-haven-pool.jpg` also spanning full width before the final 2-column rows to avoid orphan slots and match the mobile reference layout (desktop layout unchanged).
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-03 — Mobile Table Responsive Fix & DLD Permit QR Removal
- **Removed DLD Permit QR (`src/components/GroundsLandingClient.tsx`):** Removed the placeholder `DLD Permit QR` card from the footer per boss feedback.
- **Mobile Responsive Tables (`src/components/GroundsLandingClient.tsx`):** Replaced wide `min-w-[540px]` / `min-w-[600px]` horizontal-overflow tables on mobile (`< md`) with clean stacked mobile card layouts (sharing `ATHLON_LAUNCH_GROUPS`, `UNIT_COUNTS_TABLE`, and `COMPARISON_ROWS`) for:
  - *What Aldar charged last time, home by home* (all 4 columns + `GET DETAILS` now fit cleanly inside mobile viewport)
  - *Five Home Types — Sizes, Plots & Number of Homes* (ADD-ON 1)
  - *Aldar against the other big villa launches* (*How It Compares*)
- **Verification:** Ran `npx tsc --noEmit` and `npm run build` cleanly (0 errors).
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-02 — Official Privacy/Terms Content & Landing Navbar on Legal Pages
- **Privacy Policy (`src/app/privacy-policy/page.tsx`):** Replaced with the official 12-section Privacy Policy supplied by the team (FS Advisory for Real Estate L.L.C., DED License No: 1589638; GDPR/UAE PDPL/CCPA rights, marketing, data transfers, retention, etc.). Last updated: December 2026.
- **Terms & Conditions (`src/app/terms-conditions/page.tsx`):** Replaced with the official 12-section Terms & Conditions supplied by the team (advisory-intermediary role, fees, no-advice disclaimer, acceptable use, liability, UAE/Dubai governing law, etc.).
- **Same Navbar on Legal Pages (`src/components/LegalPageLayout.tsx`):** Privacy, Terms and Cookies pages now show the same navbar as the landing page (logo, `Aldar sell-outs / The project / Homes / Floor plans / Location / Pricing / FAQ`, and `JOIN THE PRIORITY LIST` CTA). Links point back to landing sections (`/#sellouts`, `/#faq`, etc.; CTA goes to `/#register`). On mobile only the logo and CTA button show, matching the landing mobile header.
- **Files modified:** `src/app/privacy-policy/page.tsx`, `src/app/terms-conditions/page.tsx`, `src/components/LegalPageLayout.tsx`, `README.md`

### 2026-12-02 — Mobile Header/Carousel Polish & Global Flag Phone Validation
- **Mobile Header & Section 2 Carousel (`src/components/GroundsLandingClient.tsx`, `src/app/globals.css`):**
  - Updated mobile header (`< md`) to display only the FS Real Estate Advisory logo and `JOIN THE PRIORITY LIST` CTA button (removed mobile hamburger menu; desktop navigation unchanged).
  - Refined Section 2 (`Aldar in Dubai / Sell-Outs`) mobile horizontal swipeable carousel with hidden scrollbar (`.no-scrollbar`), `75vw` peeking cards, slide dot indicators, and mobile prev/next buttons.
- **Global Flag Dropdown, Auto Geo-Detection & Per-Country Validation (`src/lib/phoneUtils.ts`, `src/components/PhoneInputWithCountry.tsx`):**
  - Installed `libphonenumber-js` (`1.13.17`) and `country-flag-icons` (`1.6.20`).
  - Built searchable global country dropdown (~240+ countries with 3:2 SVG flags via `country-flag-icons/3x2/flags.css`) and dynamic country-specific phone placeholders.
  - Added automatic visitor country detection (`ipwho.is` -> `ipapi.co` -> timezone guess -> `AE` fallback) so every phone field defaults to the visitor's local country flag.
  - Enabled strict per-country phone validation (`isValidPhoneNumber` via `libphonenumber-js/max`) and E.164 normalization across all 5 contact/phone fields: Hero Quiz Card, Bottom Early Access Quiz Card, Add-On 3 Document Request Form, Lead Modal, and Footer Subscribe Pill.
- **Verification:** Ran `npx tsc --noEmit` and `npm run build` cleanly (0 errors).
- **Files added:** `src/lib/phoneUtils.ts`
- **Files modified:** `package.json`, `package-lock.json`, `src/app/globals.css`, `src/data/groundsData.ts`, `src/components/PhoneInputWithCountry.tsx`, `src/components/PriorityQuizCard.tsx`, `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-02 — Keyword-Adjusted SEO Copy, 3 Add-On Sections, Mobile Fixes & Price Unification
- **Copy, Headings & Sitewide Price (`AED 2.65M`) Updates:**
  - Updated Hero H1 & subtitle (`The Grounds by Aldar — Townhouses & Villas Next to Dubai Silicon Oasis`), Ticker bar, Sell-outs first line, The Project heading, The Homes heading/sub/card lines & CTAs, Floor Plans heading, Location heading/sub, Price & Payment heading/first line, and reworded 4 FAQ entries in `src/data/groundsData.ts`.
  - Unified The Grounds starting price sitewide to `AED 2.65M` across Hero, Ticker, Sell-outs card, Project specs, Homes card, Price comparison tables, and `PriorityQuizCard.tsx` (preserving historical 2024 Athlon `AED 2.8M` figures).
- **3 New Add-On Sections (`src/components/GroundsLandingClient.tsx`, `src/data/groundsData.ts`):**
  - **ADD-ON 1 (after The Homes):** *Five Home Types — Sizes, Plots & Number of Homes* table (PDF Page 3 unit counts/sizes) with blurred prices and `Unlock` / `Unlock prices` triggers opening the Lead Modal.
  - **ADD-ON 2 (after Price & Payment):** *What 5% Down Looks Like in Dirhams (Indicative)* visual 60/40 split + AED breakdown (`AED 132,500`, `AED 1,590,000`, `AED 1,060,000`) + `Get the Full Payment Schedule` CTA.
  - **ADD-ON 3 (before FAQ):** *Get the Documents First — You Choose* (`Brochure | Floor Plans | Master Plan` toggle + inline form + WhatsApp microcopy).
- **Developer & Mobile UI Fixes:**
  - Created shared `src/components/PhoneInputWithCountry.tsx` and added country code selector to the Lead Modal (`GroundsLandingClient.tsx`) and `PriorityQuizCard.tsx`.
  - Converted Sell-outs section cards into a horizontal swipeable snap carousel on mobile.
  - Added sticky mobile bottom bar (`WhatsApp` + `Priority List →`) and adjusted floating WhatsApp/footer mobile bottom spacing.
- **Intentionally Skipped (Reserved for Boss / Pending Assets):**
  - Skipped `/api/crm` proxy route and lead/CRM webhook backend changes (per instruction).
  - Left Sell-outs resale KPIs row untouched and DLD Permit QR as placeholder pending official assets.
- **Verification:** Ran `npx tsc --noEmit` and `npm run build` cleanly (0 errors).
- **Files added:** `src/components/PhoneInputWithCountry.tsx`
- **Files modified:** `src/data/groundsData.ts`, `src/components/PriorityQuizCard.tsx`, `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-02 — Footer Legal Pages, Social Links & DLD Permit QR
- **Legal Pages Created Inside `the-grounds-nextjs/`:**
  - Added shared `src/components/LegalPageLayout.tsx`.
  - Created `/privacy-policy` (`src/app/privacy-policy/page.tsx`) using FS Real Estate Advisory's official Privacy Policy content from the root `privacy-policy.html`.
  - Created `/terms-conditions` (`src/app/terms-conditions/page.tsx`) using FS Real Estate Advisory's official Terms & Conditions content from the root `terms-conditions.html`.
  - Created `/cookies` (`src/app/cookies/page.tsx`) with a Cookies Policy covering GA4, Microsoft Clarity, Google Tag, and Meta Pixel.
- **Footer Updates (`src/components/GroundsLandingClient.tsx`):**
  - Added `Privacy Policy`, `Terms & Conditions`, and `Cookies Policy` links in the footer navigation and bottom bar.
  - Added official FS Real Estate Advisory social links (Facebook, Instagram, LinkedIn).
  - Added a `DLD Permit QR` placeholder card (`Permit No: Pending DLD Permit`) ready for official DLD QR image and Trakheesi permit number replacement.
- **Verification:** Ran `npx tsc --noEmit` and `npm run build` cleanly (all routes compiled, including `/privacy-policy`, `/terms-conditions`, `/cookies`).
- **Files added:** `src/components/LegalPageLayout.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/terms-conditions/page.tsx`, `src/app/cookies/page.tsx`
- **Files modified:** `src/components/GroundsLandingClient.tsx`, `README.md`

### 2026-12-02 — SEO Metadata, Dynamic Sitemap/Robots/Canonical & Tracking Setup
- **Dynamic Domain Configuration:** Added `src/lib/siteUrl.ts` (`getBaseUrl()`) so `canonical`, `sitemap.xml`, and `robots.txt` resolve to `http://localhost:3000` locally and automatically switch to the active live domain (`x-forwarded-host` / `host`, or optional `NEXT_PUBLIC_SITE_URL` / `SITE_URL` env override) on deployment without code edits.
- **Meta Title, Description & Robots:**
  - Updated landing page title (`The Grounds by Aldar — Townhouses & Villas for Sale in Dubai | FS Advisory`) and description (`...indicative from AED 2.65M...`).
  - Added `robots: index, follow`, `googlebot: index, follow`, and dynamic `<link rel="canonical" ...>` on `/` (`src/app/page.tsx` + `src/components/GroundsLandingClient.tsx`).
  - Added `robots: noindex, nofollow` on `/thank-you` (`src/app/thank-you/page.tsx`).
- **Sitemap & Robots Routes:**
  - Created `src/app/sitemap.ts` (includes `/` only; `/thank-you` excluded).
  - Created `src/app/robots.ts` (`Allow: /`, `Disallow: /thank-you` and `/api/`, dynamic `Sitemap:` URL).
- **Tracking & Analytics (`src/app/layout.tsx`, `PriorityQuizCard.tsx`, `ThankYouConversions.tsx`):**
  - Removed Google Tag Manager (`GTM-NFKLGFNK`).
  - Added Google Tag (`AW-17236431031` and `G-4SHHP4WMGN`), Meta Pixel (`4351367071769310`), and Microsoft Clarity (`zmr8xk6i29`) once in `<head>` (`src/app/layout.tsx`).
  - Removed premature `fbq("track", "Lead")` from `src/components/PriorityQuizCard.tsx` so conversions do not fire on the landing page.
  - Added `src/components/ThankYouConversions.tsx` on `/thank-you` to fire `gtag('event', 'conversion', { send_to: 'AW-17236431031/q1BZCODi7OYcELeh_JpA' })` and `fbq('track', 'Lead')` once upon redirect.
- **Verification:** Ran `npm run build`, `npx tsc --noEmit`, and verified SSR outputs for `/`, `/thank-you`, `/sitemap.xml`, and `/robots.txt` for both localhost and simulated live domain (`https://campaigns.fsadvisory.ae`).
- **Files added:** `src/lib/siteUrl.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/GroundsLandingClient.tsx`, `src/components/ThankYouConversions.tsx`
- **Files modified:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/PriorityQuizCard.tsx`, `src/app/thank-you/page.tsx`, `README.md`

### 2026-12-02 — Initial Setup & Documentation
- Cloned/pulled repository from `https://github.com/babar-boop/campaigns.git` (`main` branch).
- Created `the-grounds-nextjs/README.md` to track all future SEO, marketing, and landing page updates after every prompt.
- **Files added:** `the-grounds-nextjs/README.md`

