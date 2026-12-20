# TAKE IT Restaurant

A single-page React, TypeScript and Vite website for TAKE IT Restaurant in Kirama Town, Sri Lanka. It uses Tailwind CSS, Framer Motion and Lucide React. The menu is searchable and guests can contact the restaurant by phone, WhatsApp or email.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host. Once the public URL is known, set `og:image` in `index.html` to the absolute URL of the banner for social platforms that require absolute URLs.

## Edit the restaurant details

- Edit the `menu`, `photos` and contact details in `src/data.ts`.
- Keep displayed business hours and structured data in `src/App.tsx` and `index.html` in sync with any changes to `isOpen` in `src/data.ts`. The status uses the Asia/Colombo time zone.
- The supplied photos and brand graphics are stored as WebP in `public/images/`. Smaller versions are used for gallery previews and narrow hero displays.
- Featured dish photos in `public/images/` are illustrative. Replace them with restaurant food photos when available.