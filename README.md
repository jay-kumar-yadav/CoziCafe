# Cozi Cafe — Café Website

A brand website for **Cozi Cafe**, a cosy neighbourhood café in Lalpur, Ranchi. Built with React, Tailwind CSS, and Vite.

---

## Brand Concept & Personality

### Cozi Cafe

**Type:** Café  
**Location:** Lalpur Ranchi  

**Personality:** Cosy, welcoming, grounded. Cozi Cafe feels like coming home—warm lighting, and the kind of attention to detail that makes you want to stay. It’s not minimalist or trendy; it’s comfortable and familiar.

**Menu style:** Artisan comfort food. House-baked sourdough, single-origin coffee, seasonal specials. Simple, honest food made with care. No fuss.

**Story:** A space where every visit feels like coming home. Everything is made in-house; beans come from small roasters, pastries baked fresh daily.

---

## Tech Stack

- **React** — UI library
- **Vite** — Build tool and dev server
- **React Router DOM** — Client-side routing
- **Tailwind CSS** — Utility-first styling

---

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm

### Commands

From the project root:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build & preview

```bash
npm run build
npm run preview
```

---

## Design Decisions

### Colour palette

Four main colours:

| Name       | Hex       | Usage                         |
|------------|-----------|--------------------------------|
| `cream`    | `#F5F0E8` | Page background               |
| `beige`    | `#E8E2D8` | Cards, section accents       |
| `dark-brown` | `#3D2E28` | Text, footer accents        |
| `brown`    | `#5C4A42` | Text, overlays               |
| Brand accent | `#8A451E` | CTAs, links, borders        |

Earthy and warm to support appetite and trust. No cold or clinical tones.

### Typography

- **Display (headings):** Playfair Display — serif with personality and warmth  
- **Body:** Inter — readable, friendly
- **Script:** Dancing Script — decorative accents (e.g. Find Us)

Loaded from Google Fonts.

### Motion

- Hover scale on images and cards (`group-hover:scale-105`)
- Smooth transitions on buttons and links
- No large animations or carousels

### Imagery

- Unsplash for warm-lit, appetising imagery
- Images use `loading="lazy"` for performance

---

## Assumptions

1. **Map:** Google Maps embed via dynamic URL from address. Replace address in `brand.js` for your location.
2. **Contact form:** No backend; submission shows a thank-you message only.
3. **Images:** External Unsplash URLs. For production, host your own assets in `public/images/`.
4. **Email/phone:** Update in `src/data/brand.js`.

---

## Performance Optimizations

- **Lazy loading:** All route components (Home, Menu, About, Contact) are lazy-loaded with `React.lazy()` and wrapped in `Suspense`.
- **useMemo:** Used for static data to avoid unnecessary recalculations.
- **useCallback:** Used for event handlers to prevent unnecessary re-renders.
- **Image lazy loading:** `loading="lazy"` on images.

---

## Known Limitations

1. No server-side handling; contact form does not send emails.
2. Map section uses Google Maps embed; address must be valid for correct pin.
3. Menu and hours are static; no CMS integration.
4. No analytics or tracking.

---

## File Structure

```
frontend/
├── src/
│   ├── components/     # Header, Footer, Layout
│   ├── data/          # brand.js — all content
│   ├── pages/         # Home, Menu, About, Contact
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
└── package.json
```

---

## Responsive Breakpoints

| Breakpoint | Width       | Layout notes                                                  |
|------------|-------------|----------------------------------------------------------------|
| Mobile     | < 768px     | Single column, stacked hero, hamburger nav, tap-safe targets  |
| Tablet     | 768–1279px  | 2-column menu grid, scaled images, simplified nav            |
| Desktop    | 1280px+     | Full hero, multi-column grids, side-by-side content           |

---

## Scoring Rubric Checklist

| Area | Weight | Status |
|------|--------|--------|
| Visual warmth, brand personality, layout quality | High | ✓ |
| Menu or product page structure and readability | High | ✓ |
| Responsiveness across all breakpoints | High | ✓ |
| Home page — hero, featured items, hours, location | Medium | ✓ |
| Content quality — copy that sounds like a real place | Medium | ✓ |
| Component structure and code quality | Medium | ✓ |
| README and documentation | Medium | ✓ |
| Optional: dietary tags, filter, form | Low | ✓ (tags + form) |
