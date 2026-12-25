# Sangeetha Safety Nets — Policy-Compliant Website

Official website for **Sangeetha Safety Nets** (**Sangeetha Enterprises**), owned by **Rajababu Garikina**, located at **Karthik Nagar, Doddanekundi, Marathahalli, Bengaluru, Karnataka 560037, India**.

- **Working Hours**: Open 24/7
- **Experience**: 10+ Years
- **Warranty**: 10 Years Warranty (terms on `/warranty`)
- **Phone / WhatsApp**: +91 99720 55520
- **Email**: info.sangeethasafetynets@gmail.com
- **Domain**: `https://sangeethasafetynets.in`

---

## Pages Included

- `/` — Home (overview, owner details, 6 core services, 5-step process, FAQ, enquiry form)
- `/about` — Owner profile (`Rajababu Garikina`), 10+ years experience, Marathahalli address, real photo slot
- `/services` — Overview of the 6 core services offered
- `/services/balcony-safety-nets` — Balcony Safety Nets
- `/services/children-safety-nets` — Child Safety Nets
- `/services/pet-safety-nets` — Pet Safety Nets
- `/services/pigeon-safety-nets` — Pigeon Nets
- `/services/balcony-invisible-grills` — Invisible Grills (Balcony, Window & Staircase)
- `/services/ceiling-cloth-hangers` — Ceiling Cloth Drying Hangers
- `/how-we-work` — Free site visit, measurement, written quote, installation, handover
- `/warranty` — 10 Years Warranty coverage, exclusions, and claim procedure
- `/refund-policy` — Cancellation & Refund Policy
- `/gallery` — Real photo slots (zero stock photos used)
- `/service-areas` — Single Service Areas page
- `/contact` — Full address, Google Map embed, phone, WhatsApp, email, working hours, enquiry form
- `/blog` & 4 homeowner guides:
  - `/blog/popular-safety-net-and-invisible-grill-materials-grades` (HDPE vs Nylon, twine gauges, SS316 vs SS304 vs SS201 cables, tracks)
  - `/blog/how-to-choose-balcony-safety-nets-for-apartments`
  - `/blog/safety-nets-vs-invisible-grills-comparison`
  - `/blog/how-to-prepare-your-balcony-for-site-measurement`
- `/privacy-policy` & `/terms-and-conditions`

Note: All public pricing tables and per-square-foot estimates have been removed; `/pricing` permanently 301-redirects to `/how-we-work`.

---

## Remaining Optional Slots Before / After Launch

| Item | Location | Action |
| :--- | :--- | :--- |
| `[REAL PHOTO: ...]` | `src/app/about/page.tsx`, `src/app/gallery/GalleryFilterClient.tsx`, `src/utils/servicesData.ts` | Add real smartphone/camera photographs taken by `Rajababu Garikina` / team at actual Bengaluru installations. |
| `[REAL REVIEW: name, area, date, text]` | `src/data/reviews.ts` | Populate only with genuine customer reviews accompanied by proof; otherwise leave empty (reviews section stays hidden). |
| `RESEND_API_KEY` | Vercel Environment Variables | Add if automated email forwarding from `/api/contact` to `info.sangeethasafetynets@gmail.com` is desired. |

---

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```
