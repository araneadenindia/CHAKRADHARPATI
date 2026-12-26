# CHAKRADHAR PATI — Personal Portfolio (ARENEA DEN Edition)

A bespoke, multi-page editorial portfolio built with **React 19 + TypeScript + Vite + Tailwind CSS v4 + GSAP**, preserving every supplied fact, caption, photograph, and brand logo verbatim from the client content pack.

## Verified Routes

| Route | Purpose |
| --- | --- |
| `/` | Home — Hero (Asset 01 unobstructed), philosophy & affiliations band, About preview, signature Awards & Recognition gallery, Ventures ecosystem, 9SFS EDUPRO spotlight, Contact CTA |
| `/about` | Full supplied biography, Core Areas of Expertise, Philosophy, Leadership Roles & Affiliations table (no unverified dated timeline) |
| `/awards` | Signature Awards & Recognition gallery with staggered reveals and keyboard-accessible Lightbox (`Esc`, `←`, `→`) |
| `/ventures` | Overview cards for 9SFS EDUPRO, Chakri Talks, Harshateja English Medium School, and Checkmate Ops (draft) |
| `/ventures/9sfs` | Flagship 9SFS EDUPRO page with interactive **9-Step Method**, searchable **11-Category / 99-Domain Explorer**, zoomable **Original Infographic Viewer**, and listed offerings |
| `/ventures/chakri-talks` | Chakri Talks logo, Instagram CTA (`@chakri_talks`), editable placeholders, and approved reels/video container (no automatic Instagram scraping) |
| `/ventures/checkmate-ops` | Draft / unpublished editable shell for pending venture details |
| `/school` | Harshateja English Medium School profile — Managing Director, supplied logo (Est. 2019), verified scope notice |
| `/contact` | Verified phone numbers (`tel:`), email (`mailto:`), address, supplied business card image (Asset 06), and validated enquiry form (honestly labeled Demo Mode when no endpoint is set) |

## Supplied Original Assets (`public/assets/`)

All 10 original images were extracted verbatim from the client Word document (`word/media/image1.png`–`image10.png`) without AI regeneration, retouching, or recoloring:

- `01-chakradhar-hero.png` — Primary keynote portrait (Hero & About)
- `02-aksharasri-keynote.png` — Keynote Speaker @ Aksharasri Junior College
- `03-ikon-award.png` — IKON Emerging Leader Award (Mr. P. Rama Mohana Rao, 2016 Chief Secretary of Tamil Nadu)
- `04-aditya-university-award.png` — Best Resource Person Award (Mr. N. Seshareddy, Chairman of Aditya Institutions, at Aditya University) — displayed inside a balanced archival mat frame to preserve crispness at its native 441×287 resolution
- `05-aditya-degree-award.png` — Best Resource Person Award (Mr. Bevl Naidu, Director, Aditya Degree College)
- `06-contact-card.png` — Official contact business card
- `07-9sfs-logo.png` — Official 9SFS EDUPRO logo (medallion frame preserving black circular edge and exact blue/white colors)
- `08-chakri-talks-logo.png` — Official Chakri Talks logo
- `09-9sfs-infographic.png` — Official 9SFS 99-domain overview infographic (viewable in zoom modal on `/ventures/9sfs`)
- `10-harshateja-logo.png` — Official Harshateja School logo (Est. 2019)

## Quick Start

```bash
npm install
npm run dev       # Local dev server (http://localhost:5173)
npm run typecheck # TypeScript strict check
npm run build     # Production build -> dist/
npm run preview   # Preview production build
```

## Deployment Notes

- Configure SPA fallback routing on your host so deep links (`/ventures/9sfs`, `/awards`, etc.) serve `index.html`:
  - **Vercel**: add `rewrites: [{ source: "/(.*)", destination: "/" }]` in `vercel.json`.
  - **Netlify**: add `/* /index.html 200` in `public/_redirects`.
- Update `public/robots.txt` and `public/sitemap.xml` with the confirmed production domain before going live.

## Editable CMS & Data Layer

Click **CMS** in the top navigation bar (or **Manage Content (Local CMS)** in the footer) to edit:
- Hero name, titles, intro, philosophy
- Biography paragraphs & leadership roles/affiliations
- Awards titles, captions, image paths & display order
- Venture visibility, roles & summaries
- 9SFS EDUPRO philosophy, positioning & 9-Step Method descriptions
- Chakri Talks pending fields & approved reel/video links
- Checkmate Ops draft fields & publish flag
- Contact details & confirmed social links

**Important Persistence Note:** Without `VITE_CMS_API_URL` configured, edits are stored strictly in the current browser's `localStorage` and are **not cloud-synced**. Use **Export JSON** to download `chakradhar-pati-portfolio-content.json` for version-controlled updates or CMS migration.

Typed schema lives in `src/types/content.ts`; verified default seed lives in `src/data/defaultContent.ts`.

## Backend Integrations & Client Inputs Still Needed

1. **Contact Form Endpoint (`VITE_CONTACT_FORM_ENDPOINT`)**: Connect Formspree, Resend, or a custom serverless email handler. Until configured, the Contact page explicitly displays *Demo Mode • Not Connected* and never fakes delivery.
2. **Cloud CMS / Admin Auth (`VITE_CMS_API_URL`)**: Optional headless CMS (Supabase, Sanity, Strapi, etc.) with authenticated admin login if multi-device persistent editing is required.
3. **Checkmate Ops Details**: Logo, role/title, founding date, official description, services, media assets, website, and social links.
4. **Chakri Talks Details**: Chakradhar Pati's exact role/title, official mission, content pillars, description, and approved reel/video URLs.
5. **Optional Future Additions**: Verified award dates, additional speaking photos, personal social URLs (if confirmed), custom domain, and hosting destination.

