# Mr Home Repair – Website

Full-stack marketing website for **Mr Home Repair**, a family-run construction and renovation company based in Bramley, Johannesburg.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS |
| UI Animation | Framer Motion |
| Scroll / Timeline Animation | GSAP + ScrollTrigger |
| WebGL | OGL (hero particle field) |
| Routing | React Router v6 |
| Backend | Node.js + Express + TypeScript |
| Email | Nodemailer |

---

## Project Structure

```
mr-home-repair/
├── client/          # React SPA
│   └── src/
│       ├── animations/   # GSAP hooks + Framer variants
│       ├── components/   # Layout, UI, page-specific, WebGL
│       ├── data/         # Static data (reviews, team, gallery, images)
│       ├── hooks/        # Custom React hooks
│       ├── lib/          # API client + utils
│       ├── pages/        # One file per route
│       ├── styles/       # Tailwind globals
│       └── types/        # TypeScript interfaces
└── server/          # Express API
    └── src/
        ├── config/       # Environment config
        ├── controllers/  # Route handlers
        ├── middleware/   # Error handling, rate limit, validation
        ├── routes/       # Express routers
        └── services/     # Nodemailer email service
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+ (workspaces support)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the server

```bash
cp server/.env.example server/.env
```

Open `server/.env` and fill in your SMTP credentials:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_TO=mrhomerepair@absamail.co.za
```

> **Gmail tip:** Use an [App Password](https://myaccount.google.com/apppasswords), not your regular password.

### 3. Run in development

```bash
npm run dev
```

- Client: http://localhost:3000
- Server: http://localhost:5000
- Health check: http://localhost:5000/api/health

---

## Image Setup

All images are currently loaded from **Google Drive** using direct CDN URLs. This is fine for development, but for production you should:

1. Download each image from the Google Drive links in the PDF spec
2. Place them in `client/public/images/`
3. Update `client/src/data/images.ts` to use local paths instead of `driveUrl()`

### Gallery photos

The gallery category photo grids are currently empty (placeholder arrays). To populate them:

1. Open `client/src/data/gallery.ts`
2. Download photos from the Google Drive folders listed in the comments
3. Add them to `client/public/images/gallery/<category>/`
4. Create entries using the `photo()` helper

```typescript
// Example:
photos: [
  photo('bath-1', 'GOOGLE_DRIVE_FILE_ID', 'Bathroom renovation 1'),
  // -- or use local path:
  { id: 'bath-1', url: '/images/gallery/bathroom/photo1.jpg', thumbnailUrl: '/images/gallery/bathroom/photo1.jpg', alt: 'Bathroom renovation 1' },
]
```

### Hero slider images

Replace the empty `imageUrl` values in `client/src/data/slides.ts` with actual hero images.

---

## Design Assumptions

| # | Assumption | Notes |
|---|---|---|
| A1 | **Font:** Montserrat (headings) + Inter (body) | Not specified in PDF — change `tailwind.config.ts` + `index.html` font links |
| A2 | **Footer:** Logo, nav, contact info, copyright | Footer section cut off in PDF |
| A3 | **Quote form** sends to `mrhomerepair@absamail.co.za` | Configure via `CONTACT_TO` env var |
| A4 | **Hero slider** built fresh with brand gradients | PDF said "already made" but no code provided |
| A5 | **Gallery photos** use Google Drive URLs | Need local copies for production |
| A6 | **Terms & Conditions** is a placeholder page | Actual legal content not provided |

---

## Production Build

```bash
# Build both client and server
npm run build

# Start production server (serves static client + API)
npm start
```

The Express server in production mode serves the built React SPA from `client/dist/` and handles all API routes under `/api/*`.

---

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/our-services` | Our Services |
| `/gallery` | Gallery hub |
| `/gallery/:category` | Category gallery (bathroom/exterior/interior/kitchen/entertainment) |
| `/about-us` | About Us |
| `/get-a-quote` | Quote Request Form |
| `/contact-us` | Contact Us |
| `/terms-and-conditions` | Terms & Conditions |

---

## Accessibility

- All interactive elements have ARIA labels
- Keyboard navigation: Tab, Enter, Escape (modals), Arrow keys (sliders)
- `prefers-reduced-motion`: all GSAP/OGL animations disabled; Framer Motion degrades gracefully
- Focus rings visible for keyboard users (Tailwind `focus-visible:ring`)
- Semantic HTML throughout (headings hierarchy, `<address>`, `<nav>`, `<main>`, `<footer>`)
