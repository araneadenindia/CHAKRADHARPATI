# CHAKRADHAR PATI — Personal Portfolio

**Made with precision by ARENEA DEN.**

A bespoke, multi-page editorial portfolio built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + GSAP**, preserving every supplied fact, caption, photograph, and brand logo verbatim.

## Public Routes

| Route | Purpose |
| --- | --- |
| `/` | Home — Hero (Asset 01 unobstructed), GSAP interactive Leadership & Community Service showcase (`02` JCI President featured), About preview, Awards & Recognition gallery (updated order + 2025/2026), Ventures (3 balanced cards), Chakri Talks Reels showcase, 9SFS EDUPRO Reels showcase, Contact CTA |
| `/about` | Full supplied biography, Core Areas of Expertise, Philosophy, Leadership Roles & Affiliations table |
| `/awards` | Signature Awards & Recognition gallery with staggered reveals and keyboard-accessible Lightbox (`Esc`, `←`, `→`) |
| `/ventures` | Overview cards for 9SFS EDUPRO, Chakri Talks, and Harshateja English Medium School |
| `/ventures/9sfs` | Flagship 9SFS EDUPRO page with interactive **9-Step Method**, searchable **11-Category / 99-Domain Explorer**, zoomable **Original Infographic Viewer**, and listed offerings |
| `/ventures/chakri-talks` | Chakri Talks logo, Instagram CTA (`@chakri_talks`), and approved reels/video container |
| `/school` | Harshateja English Medium School profile — Managing Director, supplied logo (Est. 2019) |
| `/contact` | Verified phone numbers (`tel:`), email (`mailto:`), address, supplied business card image (Asset 06), and real **WhatsApp Enquiry** redirect (`https://wa.me/7672009136?text=...`) with copy/email fallbacks |

## Private Admin Console (Not Linked Publicly)

- `/admin` — Administrator sign-in screen (`noindex, nofollow`)
- `/admin/dashboard` — Protected content-management dashboard (unauthenticated visitors redirect to `/admin`)

### Server-Side Authentication Setup (`api/admin/*`)

Admin credentials are **never** hardcoded in frontend code or `VITE_*` variables. Serverless API routes under `api/admin/` use salted `scrypt` password hashing, HMAC-SHA256 signed `HttpOnly; Secure; SameSite=Strict` session cookies, brute-force rate limiting, and mandatory first-login password rotation warnings.

Generate your hashed secrets locally:

```bash
node scripts/hash-admin-password.mjs "<your-strong-password>"
```

Set the generated values as **server-side** environment variables on your host (e.g., Vercel Project Settings → Environment Variables):

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD_HASH`
- `ADMIN_SESSION_SECRET` (32+ random characters)
- `ADMIN_REQUIRE_PASSWORD_CHANGE=true` (set to `false` after rotating your temporary password)

## Supplied Original Assets (`public/assets/`)

- `01-chakradhar-hero.png` — Primary keynote portrait
- `03-ikon-award.png` — 1. IKON Emerging Leader Award (Mr. P. Rama Mohana Rao, 2016 Chief Secretary of Tamil Nadu)
- `04-aditya-university-award.png` — 2. Best Resource Person Award (Mr. N. Seshareddy, Chairman of Aditya Institutions, at Aditya University — 2025)
- `05-aditya-degree-award.png` — 3. Best Resource Person Award (Mr. Bevl Naidu, Director, Aditya Degree College — 2026)
- `02-aksharasri-keynote.png` — 4. Keynote Speaker @ Aksharasri Junior College
- `06-contact-card.png` — Official contact business card
- `07-9sfs-logo.png` — Official 9SFS EDUPRO logo
- `08-chakri-talks-logo.png` — Official Chakri Talks logo
- `09-9sfs-infographic.png` — Official 9SFS 99-domain overview infographic
- `10-harshateja-logo.png` — Official Harshateja School logo (Est. 2019)

## Quick Start

```bash
npm install
npm run dev       # Local dev server
npm run typecheck # TypeScript strict check
npm run build     # Production build -> dist/
npm run preview   # Preview production build
```

## Notes for Live Instagram API & Persistent Cloud CMS

- **Instagram Reels:** No scraping or frontend API tokens are used. Reels are managed cleanly inside `/admin/dashboard` (**Chakri Talks Reels** & **9SFS Reels** tabs) using official public Instagram Reel URLs & optional thumbnails/uploads, with official Instagram embed previews loaded on demand. For automated syncing, deploy a server-side proxy exposing `VITE_IG_REELS_PROXY_URL` with Meta tokens kept strictly server-side.
- **Persistent Multi-Device CMS:** Without `VITE_CMS_API_URL`, admin edits save to the current browser's `localStorage` and can be exported/imported as JSON.
