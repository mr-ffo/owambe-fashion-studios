# Owambe Fashion Studio

A refined, high-converting, SEO-friendly Blezstiches fashion tailoring web app crafted for the **New Year 2027 Festive Season** — complete with 3D interactive motion cards, WhatsApp Style Finder booking flow, and a passcode-protected **Admin Studio** (`/admin`) for uploading newly sewn outfits (photos, videos, names, prices, and social video links).

## What Was Refined

- **Removed all Adire references** from copy, metadata, keywords, and gallery items.
- **High-Converting Tailor UX**:
  - Clean sticky header with New Year 2027 festive announcement marquee
  - 3D-tilted editorial hero & Lookbook cards with subtle champagne-gold glare
  - Dynamic **Lookbook** with category filters, video playback, lightbox modal, and 1-tap **"Order Style on WhatsApp"**
  - **60-Second Style Finder Quiz** (Occasion → Fit Method → Delivery) that sends a structured booking summary straight to WhatsApp
  - **First-Time Fit Guarantee** & transparent 4-step Blezstiches process
  - Real client testimonials (**Mrs. Adebayo Oluwabukumi** & **Folarin Favour O.**)
  - Embedded Google Map for **Mole-Ayo, Ilu Awela, Toll Gate, 5 Alafia St, Ota, Ogun State**
  - Floating WhatsApp concierge CTA (`+234 808 619 7574`)
- **Admin Studio (`/admin`)**:
  - Server-side email & password login validated strictly against `email` and `password` in `.env` (`HttpOnly` signed session cookie)
  - Drag-and-drop **Photo OR Video** uploads (plus direct URL option)
  - Add **outfit name, category, starting price, fabric note, short description, and social video link** (TikTok, Instagram Reel, YouTube Shorts, Facebook)
  - Festive Edit badge toggle, Edit, Delete, Search/Filter, and JSON Backup/Import
  - Zero-setup persistence in browser **IndexedDB** so it works immediately on Netlify static/edge hosting (ready to upgrade to Cloudinary/Supabase anytime)
- **SEO Ready**:
  - Semantic headings, OpenGraph & Twitter cards, canonical URL
  - Rich `LocalBusiness` + `OfferCatalog` JSON-LD schema
  - Dynamic `sitemap.xml` and `robots.txt` (with `/admin` disallowed from indexing)

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` for the storefront and `http://localhost:3000/admin` for the Admin Studio.

## Environment Variables

Configure these in `.env` locally and in **Vercel → Project Settings → Environment Variables**:

```env
email=your_admin_email
password=your_admin_password
```

## Build & Deploy to Netlify

```bash
npm run build
```

Push this repository to `https://github.com/mr-ffo/owambe-fashion-studio.git` and connect it to your existing Netlify site (`owambe-fashion-studio.netlify.app`). `netlify.toml` is already configured.
