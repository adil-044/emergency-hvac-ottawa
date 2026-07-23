# Emergency HVAC Ottawa

Cinematic one-pager for **Jake** — owner / lead technician. Affordable AC & HVAC services in Ottawa.

**Live:** https://adil-044.github.io/emergency-hvac-ottawa/  
**Brand site:** https://www.emergencyhvacottawa.com  
**Phone:** 613-818-4496

## Design system

| Token | Hex | Role |
|---|---|---|
| bg | `#0c1218` | Cool charcoal stage |
| ice | `#6eb6e0` | Trust / AC cool signal |
| amber | `#e8a54b` | Call CTA (urgency without scam-red) |
| paper | `#e8eef4` | Quote plates |

**Scene:** Ottawa homeowner under heat/cold stress → needs honest licensed local tech.  
**Strategy:** Restrained cool trust + amber CTA (vault [[Color by Customer Type]] — premium local services).  
**Type:** Barlow Condensed (industrial nameplate) + Karla (clear body).

## Motion

GSAP ScrollTrigger continuous story: clip-path hero, word-split headlines, pinned chapters with scrub, horizontal offers strip, mask reveals. Framer Motion on offer cards. `prefers-reduced-motion` supported.

## Stack

Next.js 15 · TypeScript · Tailwind 3 · GSAP · Framer Motion · Pexels media

## Dev

```bash
npm install
npm run dev
```
