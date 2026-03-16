# Mr Home Repair – Website

Business website for **Mr Home Repair**, a family-run construction and renovation company based in Bramley, Johannesburg.

**Live site:** [mrhomerepair.co.za](https://mrhomerepair.co.za)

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
| Email | Resend API |

---

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/our-services` | Our Services |
| `/gallery` | Gallery hub |
| `/gallery/:category` | Category gallery (bathroom / exterior / interior / kitchen / entertainment) |
| `/about-us` | About Us |
| `/get-a-quote` | Quote Request Form |
| `/contact-us` | Contact Us |

---

## Project Structure

```
mr-home-repair/
├── client/          # React SPA
│   └── src/
│       ├── animations/   # GSAP hooks + Framer variants
│       ├── components/   # Layout, UI, page-specific, WebGL
│       ├── data/         # Static data (reviews, team, gallery, slides)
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
        └── services/     # Resend email service
```

---

## Local Development

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the server

Create `server/.env`:

```env
PORT=5000
NODE_ENV=development
RESEND_API_KEY=your_resend_api_key
CONTACT_TO=your@email.com
CORS_ORIGINS=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=20
```

### 3. Run in development

```bash
npm run dev
```

- Client: http://localhost:3000
- Server: http://localhost:5000
- Health check: http://localhost:5000/api/health

---

## Deployment

| Part | Platform |
|---|---|
| Frontend | KonsoleH shared hosting (`public_html/`) |
| Backend | Railway |
| Email | Resend (domain `mrhomerepair.co.za` verified) |

To redeploy the frontend, build and upload the output:

```bash
cd client
npm run build
# Upload contents of client/dist/ to public_html/
```

---

## Accessibility

- All interactive elements have ARIA labels
- Keyboard navigation: Tab, Enter, Escape (modals), Arrow keys (sliders)
- `prefers-reduced-motion`: all GSAP/OGL animations disabled; Framer Motion degrades gracefully
- Focus rings visible for keyboard users (Tailwind `focus-visible:ring`)
- Semantic HTML throughout (headings hierarchy, `<address>`, `<nav>`, `<main>`, `<footer>`)
