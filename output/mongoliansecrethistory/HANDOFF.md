# Handoff — mongoliansecrethistory

## Visual Direction
Parchment Nomad — warm paper surfaces, editorial whitespace, monochrome pill-button UI

## Chosen Homepage Option
Option A — Parchment Nomad

## Preview Files
- `designs/homepage-option-a.png` — Homepage preview (Option A)
- `designs/design.png` — Full design export
- `designs/design.pen` — Full Pencil design file

## Pages to Build
| Route | Type | Notes |
|-------|------|-------|
| / | Homepage | Hero + Steps + Featured Tours + Blog News sections |
| /tours | Tours Listing | Grid of tour cards |
| /tours/[slug] | Tour Detail | Hero image, info, itinerary, booking sidebar |
| /about | CMS Content | About the company |
| /accommodation | Accommodation | Grid of accommodation types |
| /plan-your-trip | Plan Your Trip | Step-by-step planning guide |
| /blog | Blog Listing | Grid of blog posts |
| /blog/[slug] | Blog Detail | Full article |
| /pricing | Pricing | Three-tier pricing cards |
| /testimonials | Testimonials | Customer reviews grid |
| /book-online | Book Online | Booking inquiry form |
| /contact | Contact | Contact info + form |
| /login | Login | Email/password + Facebook/Twitter OAuth |
| /register | Register | Registration form + Facebook/Twitter OAuth |
| /terms | Terms & Conditions | Legal text |

## Design Tokens
Refer to `design-tokens.json` for all colors, typography, spacing, radius, shadows, and motion values.

## UI Libraries
Refer to `ui-libraries.json` for installed packages.

## Animation Spec
- Motion Level: 1 (Polished)
- Scroll: Native browser scroll
- Text animation: None (static)
- Hover: Subtle card lift on hover
- Page transition: Fade
- Ambient: None
- Micro: Pill-button hover state transitions

## Key Design Elements
- Warm paper canvas (#fdfcfc), sand cards (#f5f3f1)
- All buttons: black filled pill (9999px radius) with white text, or white outlined pill with black text
- Display headings: DM Sans 300 weight
- Body text: Inter 400 weight
- Decorative violet/orange gradient orbs (non-interactive, low opacity)
- 1200px max-width centered content
- 20px card radius, 9999px button radius

## Approval Record
- [x] Homepage previews created (Options A, B, C)
- [x] Option A selected by user
- [x] Full design expanded to all pages
- [x] User requested Register page added
- [x] User requested OAuth on Login/Register
- [x] User requested Option C full design (created but not selected)
- [x] User confirmed Option A for frontend build
