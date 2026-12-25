# DESIGN.md — Maison Ember

## 1. Discovery Context
- **Artifact type**: Hospitality & Fine Dining Restaurant Website (Multi-page showcase: Home, Seasonal Menu, Private Dining & Events, Our Story, Reservations/Tracking).
- **Fictional client brand**: **Maison Ember** — Wood-Fired Dining & Seasonal Kitchen, Austin, TX.
- **Audience & positioning**: Discerning diners, date-night guests, culinary travelers, and private-event hosts in South Congress, Austin. Positioning: intimate, wood-fired hearth craftsmanship, warm editorial hospitality, refined without pretension.
- **Primary action**: Reserve a Table / Explore the Seasonal Menu.
- **Brand adjectives**: Warm, Hearth-Fired, Intimate, Tactile, Unhurried.
- **Aesthetic essence**: *Espresso, Bone & Burnished Copper.*
- **Agency signature**: Concept & Build by Creative Realm Designs · Customizable Template.

## 2. Aesthetic Commitment & Signature Move
- **Direction**: Quiet editorial luxury inspired by tactile print menus, blackened oak, limewashed plaster, and glowing white-oak embers. Inspired by hospitality-first generosity (photography carries emotional weight, clear hierarchy, single brand voltage) adapted to a dark-warm evening dining palette.
- **What we explicitly rejected**: Overused Inter/Roboto typography, purple/indigo/violet SaaS gradients, bouncing floating action buttons, glassmorphic noise overlays, glowing neon accents, and third-party Elfsight/template branding chrome.
- **Signature move**: **The Hearth Ledger** — pairing full-bleed moody hearth photography with calm bone-paper bands (`#F6F1EA`), hairline architectural dividers (`#E2D9CE`), generous asymmetric typography in `Cormorant Garamond`, and a single subtle slow-settled motion curve (`cubic-bezier(0.22, 1, 0.36, 1)`) wrapped in `<MotionConfig reducedMotion="user">`.

## 3. Typography System
- **Display family**: `Cormorant Garamond` (Google Fonts, weights `400`, `500`, `600`, `700`, italic `400`) — CSS var `--font-display`.
- **Body & UI family**: `Plus Jakarta Sans` (Google Fonts, weights `400`, `500`, `600`, `700`) — CSS var `--font-sans`.
- **Modular scale** (base `16px`, ratio ~`1.25–1.33`):
  - `display-xl`: `clamp(2.75rem, 5.5vw, 4.75rem)` / `1.06` / `-0.02em` (Hero title)
  - `display-lg`: `clamp(2.125rem, 3.6vw, 3rem)` / `1.12` / `-0.015em` (Section headings)
  - `display-md`: `1.75rem` (28px) / `1.2` (Card/subsection headings)
  - `title-md`: `1.25rem` (20px) / `1.3` (Dish titles & feature heads)
  - `body-md`: `1rem` (16px) / `1.65` (Running prose, max measure 65ch)
  - `body-sm`: `0.875rem` (14px) / `1.5` (Card meta, nav, captions, tabular numerals for prices)

## 4. Color System (OKLCH-authored, 60-30-10)
| Role | Hex | OKLCH | Usage |
|---|---|---|---|
| `bg` (Bone Canvas) | `#F6F1EA` | `oklch(0.958 0.012 75)` | Primary light editorial sections |
| `surface` (Warm Linen) | `#FFFDF9` | `oklch(0.992 0.005 75)` | Elevated cards, modals, forms |
| `surface-alt` (Soft Parchment) | `#EFE8DD` | `oklch(0.932 0.016 74)` | Subtle alternating bands & chips |
| `surface-deep` (Espresso Charcoal) | `#1A1614` | `oklch(0.195 0.012 45)` | Hero, Private Dining/Connect band, Footer |
| `surface-ember` (Warm Charcoal) | `#241E1B` | `oklch(0.240 0.014 45)` | Elevated cards on dark sections |
| `fg` (Deep Espresso Ink) | `#1F1A17` | `oklch(0.215 0.012 45)` | Primary text on light surfaces (~14.5:1) |
| `fg-dark` (Bone White) | `#F4EFE8` | `oklch(0.952 0.011 75)` | Primary text on dark surfaces (~15.2:1) |
| `muted` (Warm Stone) | `#635851` | `oklch(0.468 0.018 50)` | Secondary text on light (~6.0:1 AA+) |
| `muted-dark` (Ash Linen) | `#C2B7AC` | `oklch(0.785 0.018 65)` | Secondary text on dark (~8.1:1 AA+) |
| `border` (Stone Hairline) | `#E2D9CE` | `oklch(0.885 0.018 70)` | Light dividers & card hairlines |
| `border-dark` (Charcoal Rule) | `#3A312C` | `oklch(0.320 0.015 45)` | Dark dividers & card outlines |
| `accent` (Burnished Copper) | `#B86A35` | `oklch(0.575 0.125 50)` | Primary CTAs, active indicators |
| `accent-hover` (Deep Ember) | `#9C5628` | `oklch(0.505 0.120 48)` | CTA hover/active state |
| `accent-soft` (Warm Brass) | `#D49A6A` | `oklch(0.715 0.098 58)` | Accent text/icons on dark espresso (`#1A1614`, ~6.9:1) |
| `success` (Sage Herb) | `#2F5E44` | `oklch(0.435 0.068 155)` | Vegetarian / positive state |
| `warning` (Ochre Spice) | `#9B6A1A` | `oklch(0.555 0.115 72)` | Seasonal notice / caution |
| `error` (Roasted Crimson) | `#A33224` | `oklch(0.465 0.145 30)` | Spicy badge / error validation |

*Note*: Zero purple/violet/indigo gradients anywhere.

## 5. Spacing, Radius & Elevation
- **Spacing base**: `4px` (`8 / 12 / 16 / 24 / 32 / 48 / 64 / 96` rhythm). Tight within grouped elements, generous (`py-20` to `py-28`) between major editorial bands.
- **Radius discipline**: Two primary tiers — `rounded-sm` (`4px`–`6px`) for images/cards/inputs in editorial contexts, and `rounded-full` (`9999px`) strictly for primary pill CTAs, filter chips, and the subtle agency badge.
- **Shadow approach**: Defined hairline edge (`1px solid var(--border)`) as the default; quiet warm shadow (`0 12px 32px -12px rgba(26, 22, 20, 0.12)`) only on modals and hovered primary cards — never heavy stacked drop shadows.

## 6. Craft Layer
- **Layout**: Centered container `max-w-7xl` with generous horizontal gutters; asymmetric 2-column editorial story/gallery split; 3-column signature dishes showcase; clean 4-column private dining pillars; dark espresso contact & reservation band leading seamlessly into the footer.
- **Components & States**: Every button, link, input, card, and menu filter pill includes distinct default, hover, active, `focus-visible`, and disabled states. Menu prices use `tabular-nums`.
- **Motion**: Transform & opacity only, `duration: 0.5s–0.7s` with `ease: [0.22, 1, 0.36, 1]`. No infinite bouncing icons or aggressive scaling. Wrapped globally in `<MotionConfig reducedMotion="user">` plus CSS `@media (prefers-reduced-motion: reduce)`.
- **Imagery**: Real local photography from `public/Truck/`, `public/HomeCarousel/`, `public/Food/`, and `public/Menu_Images/` with warm dark scrims on heroes for guaranteed text legibility.
- **Accessibility (WCAG 2.2 AA)**: Visible skip link, `focus-visible` copper outline rings, semantic landmarks (`header`, `main`, `footer`, `nav`), explicit `<label>` elements on all form controls, `aria-label` on icon-only buttons, ≥ 4.5:1 text contrast on both bone and espresso surfaces, ≥ 44px touch targets on primary actions.

## 7. Slop-Audit Result
- **Typography**: Passed (`Cormorant Garamond` + `Plus Jakarta Sans`; removed `Inter`, `Samarkan`, `Against`).
- **Color**: Passed (warm espresso + bone + burnished copper; zero purple/AI-slop gradients; AA contrast checked).
- **Third-party cleanup**: Passed (removed original developer credit, personal names, emails, Katy address, Elfsight third-party widget, and third-party ordering IDs from rendered UI; `LICENSE` file preserved untouched).
- **Agency signature**: Passed (subtle footer credit line + discreet floating bottom-right corner pill).
- **Motion & a11y**: Passed (`prefers-reduced-motion` honored globally; visible focus rings; clean state matrices).

## Changelog
- `2026-12-24` — Initial `DESIGN.md` authored for **Maison Ember** (Austin, TX) by Creative Realm Designs.
