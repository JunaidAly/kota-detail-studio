# KŌTA Auto Atelier — Next.js Proof of Concept

Original, bespoke auto detailing studio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling.

## Features
- **Homepage (`/`)**: Full-viewport `h-svh` studio hero with parallax depth, interactive Before/After Paint Correction Inspector slider, sticky stacking process cards (GSAP ScrollTrigger), clip-path mask reveal, client garage testimonials, magnetic CTAs, and fixed footer reveal.
- **Inner Page (`/services`)**: Live interactive **Service & Quote Builder** (vehicle class, core packages, precision add-ons, real-time bay time & pricing) connected to a pre-filled shadcn/ui booking dialog, technical specifications table, and FAQ accordion.
- **Accessibility & Performance**: `prefers-reduced-motion` support via `gsap.matchMedia()`, `ScrollTrigger.config({ ignoreMobileResize: true })`, `next/font` typography (`Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`), and immutable image cache headers.

## Run Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel (Live Link)
```bash
npx vercel
```
Or push this folder to a GitHub repo and import it in [vercel.com/new](https://vercel.com/new).
