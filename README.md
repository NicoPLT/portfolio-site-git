# Nicolò Poletto — Portfolio

Run `npm ci` and `npm run dev` with Node.js 24. Open [localhost](http://localhost:3000). For production, run `npm run build` and `npm start`.

Set `NEXT_PUBLIC_FULL_SCREEN=true` in `.env.local` and restart or rebuild for full viewport presentation. Small screens use the full viewport automatically.

## Editing the site

- `components/Hero.tsx` contains the navigation, email, portrait and quote.
- `components/Personal.tsx` holds the profile, skills, education, experience, services, LinkedIn post IDs, contact form and footer. The age and copyright year are static. LinkedIn serves the seven posts in lazy-loaded iframes.
- `components/Projects.tsx` contains the 15 projects and their categories. Local images and downloads live in `public/assets/work`. The fallback link points to the original Netlify site.
- `components/motion.ts` connects Lenis to the GSAP ticker. CSS sticky positioning holds the hero and quote within the internal viewport. Reduced motion removes the long scroll tracks.
- Send Message opens a prefilled draft using the visitor’s email application. The visitor confirms delivery there. There is no server-side mail service configured.

## Static hosting

Netlify uses the settings in `netlify.toml`. To build for another static host, set `STATIC_EXPORT=true`, run `npm run build` and serve the contents of `out/` from the domain root.
