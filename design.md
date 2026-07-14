# Design System — Bosque Universitário

Landing page (one page, mobile-first) to capture WhatsApp leads for a planned residential
neighborhood in Mossoró/RN, financed via "Minha Casa Minha Vida".

## Reference
Based on the provided HTML mock (editorial/warm real-estate style — Fraunces serif headlines,
Inter body, IBM Plex Mono labels, warm off-white background with gold accents).

## Colors
- `--bg`: #FBFAF8 (warm off-white background)
- `--bg-warm`: #F1ECE3 (warm card/section background)
- `--ink`: #16140F (near-black text)
- `--ink-soft`: #58544C (secondary text)
- `--ink-faint`: #8A867C (tertiary/labels)
- `--gold`: #E3B33C (primary accent, CTA)
- `--gold-deep`: #A97A1E (accent text, icons)
- `--white`: #FFFFFF
- line: rgba(22,20,15,0.12)

## Typography
- Display/headlines: **Fraunces** (serif, weight 600), tight letter-spacing
- Body: **Inter**
- Labels/mono accents (eyebrows, tags, prices): **IBM Plex Mono**, uppercase, letter-spacing 0.1-0.14em

## Layout
- Single-column, mobile-first, max content width ~640px centered, generous padding
- Sections with 52px vertical padding, alternating bg (white / warm / dark ink for gallery)
- Rounded-corner cards (6-8px), thin hairline borders, soft large shadows on hero/photos
- Sticky WhatsApp CTA button appears after hero section scrolls out of view

## Components
- **Buttons**: full-width, gold (`btn-gold`) for primary CTAs, dark ink for secondary; WhatsApp icon inline
- **Ticket/calculator card**: perforated top edge (radial-gradient trick), rent calculator input
- **Benefit rows**: icon circle (gold-deep stroke) + text, divided by hairlines
- **Steps**: numbered list (01/02/03) with mono index
- **Dark gallery section**: horizontal scroll-snap cards over ink background, gold tags
- **FAQ**: native-style accordion with plus/minus icon rotation
- **Proximity list**: place + distance rows

## Assets (packages/web/public/assets/)
- logo.png — Bosque Universitário logo (yellow badge)
- gate.jpg — entrance/portaria render
- praca.jpg — praça teaser
- quadra.jpg — sports court render
- ubs.jpg — health unit (UBS) render
- casa1/2/3.png — delivered house photos
- siteplan.jpg — neighborhood map with PRAÇA/UBS pins
- seguranca.jpg — R$5.000 bonus flyer for security forces

## CTA / Lead capture
All CTAs open WhatsApp (wa.me) with a prefilled message to +55 84 99961-4293.
One special CTA for security forces (police/firefighters/guarda municipal) with its own message.

## Motion
Subtle fade/slide-up reveal on scroll for sections (CSS/Framer Motion), smooth scroll,
sticky CTA fade in/out via IntersectionObserver-equivalent (React state + scroll listener).
