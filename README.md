# Shubham Bhosale — Portfolio

Personal portfolio of **Shubham Bhosale**, a Java Backend Engineer from Pune who builds secure backend systems — from legacy Spring to modern Spring Boot products. He is also the creator of [PaisaSync](https://github.com/bshubham13/PaisaSync), a personal finance application.

The site is built like a product launch page rather than a plain résumé: a 3D hero, scroll-driven pinned sections, and motion throughout.

## What's inside

- **Hero** — large display typography over a Three.js scene (golden knot mesh with a particle field that reacts to the mouse)
- **Production-grade backend, not slides** — positioning section on backend engineering work
- **Work** (`#work`) — featured project showcase, including PaisaSync
- **Skills** (`#skills`) — backend and engineering skill set
- **Contact** (`#contact`) — ways to reach Shubham

## Tech stack

- **React 19** + **TypeScript** + **Vite 6**
- **Three.js** via **React Three Fiber** and **drei** for the 3D hero
- **GSAP** (ScrollTrigger) and **Framer Motion** for scroll and entrance animation
- **Lenis** for smooth scrolling
- **Tailwind CSS 3** with PostCSS and Autoprefixer
- **ESLint** with React Hooks and React Refresh rules

## Project structure

```text
portfolio-v1/
├── index.html          # Page shell, title and SEO/OG meta tags
├── src/
│   ├── App.tsx         # Entire page: 3D hero, sections, animation wiring
│   ├── main.tsx        # React entry point
│   └── index.css       # Tailwind directives and global styles
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── tsconfig*.json
```

## Run locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # Type-check (tsc -b) and build for production
npm run lint      # Run ESLint
npm run preview   # Preview the production build locally
```

## Notes

- This is version 1 of the portfolio; a newer iteration exists in a separate repository.
- The page content (work, skills, contact) lives directly in `src/App.tsx` — edit there to update the site.
