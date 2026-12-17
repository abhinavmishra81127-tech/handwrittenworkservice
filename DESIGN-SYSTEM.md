# Design System: Handwritten Work Services

## 1. Reference analysis

**Source:** https://freelancingworkfromhome-sv255.bharatxweb.online/ (inspected 2026-12-16)

**Limitation:** the fetch tool returned the page only as converted text, not HTML. Exact CSS colours, font sizes, spacing, card dimensions, shadows, breakpoints, SVG icons, animations and tracking scripts **could not be extracted**. As the brief instructs, the design below uses the fallback palette and is written from scratch. No reference code, images or text were copied.

**Section order found on the reference:**
1. Header with logo and a "Trusted Partner" badge
2. One-line hero
3. Three project cards (7, 10 and 15 days) showing salary, advance and registration fee
4. Stat tiles (members, deliveries, 24x7 support)
5. Monthly projects line
6. "Why join" cards: three benefits
7. Four-step "How it works"
8. Six testimonials
9. FAQ (four questions)
10. Closing Telegram CTA
11. Footer with agency credit

**Excluded on purpose (unverified or misleading):**
- ₹ salary, advance and registration-fee figures
- "70% advance" and "half salary within 30 minutes"
- Member and delivery counters (they displayed as 0)
- 24x7 support
- "Trusted Partner" / "corporate company" claims
- All six testimonials
- Infinity Publication and BharatX branding and logo

## 2. Tokens (`css/style.css` → `:root`)

| Token | Value | Use |
|---|---|---|
| `--c-primary` | #0B1F3A | Hero, CTA band, dark surfaces |
| `--c-primary-2` | #13315C | Gradient end |
| `--c-secondary` | #2563EB | Links, kickers, icons |
| `--c-gold` | #D4A017 | Highlights, focus ring, featured card |
| `--c-telegram` | #229ED9 | Telegram brand accents |
| `--c-telegram-dark` | #0E77AD | Telegram button background (white text passes AA) |
| `--c-bg` | #F8FAFC | Page background |
| `--c-tint` | #EEF3FB | Alternate section background |
| `--c-heading` | #0F172A | Headings |
| `--c-text` | #64748B | Body text |
| `--c-border` | #E2E8F0 | Borders and dividers |

**Typography:** Poppins 600/700 for headings and Inter (variable, 400–700) for body. Both are self-hosted latin-subset WOFF2 files in `assets/fonts/` with `font-display: swap`.

| Role | Size |
|---|---|
| H1 | `clamp(2.125rem, 8vw, 3.5rem)` |
| H2 | `clamp(1.625rem, 5vw, 2.375rem)` |
| H3 | 1.125rem |
| Body | 1rem / 1.65 |
| Small | .9375rem |
| Kicker | .8125rem, uppercase, 0.12em tracking |

**Spacing scale:** `--s-1` … `--s-9` = 4, 8, 12, 16, 24, 32, 48, 64, 96 px.

**Radius:** 8, 14, 20 px, and pill (999px).

**Shadows:**
- `--sh-sm`: hairline
- `--sh-md`: cards on hover
- `--sh-lg`: dialogs

## 3. Components

| Component | Class | Notes |
|---|---|---|
| Buttons | `.btn` + `.btn-telegram` / `.btn-outline` / `.btn-ghost` | Sizes: `.btn-sm`, `.btn-lg`. Minimum tap target 48px. |
| Card | `.card` | White, 1px border, 20px radius, lifts on hover at ≥900px |
| Project card | `.project-card` | 4px top border. `.featured` uses a gold border. Fields are a `<dl class="specs">`. |
| Feature | `.card.feature` | 48px icon tile |
| Step | `.step` | Gradient number disc |
| Gallery figure | `.gallery figure` | 4:3 image with caption and label |
| FAQ | `.faq-item` / `.faq-q` / `.faq-a` | WAI-ARIA button and region. Opens one at a time. Animated with grid rows. |
| Floating CTA | `.fab` | Fixed bottom right, 56px, soft pulse (turned off under reduced motion). Collapses to an icon below 375px. |
| Consent | `.consent` | Appears only when a Pixel ID is set |
| Placeholder | `.placeholder` | Yellow highlight for unverified data |
| Launch blocker | `.blocker` | Dashed gold box on the legal pages |

**Adding verified stats later:** use `.cards-4` containing `.card` elements, each with a large number in an `<h3>` and a label in a `<p>`. Add them only with documented, verifiable figures.

## 4. Breakpoints (`css/responsive.css`)

| Width | Behaviour |
|---|---|
| ≤374px | Narrower gutters, icon-only floating button |
| ≥600px | Two-column features, gallery and steps. Monthly box becomes a row. Three-column footer. |
| ≥900px | Desktop nav, two-column hero, three project cards, four-up features and steps, hover lifts |
| ≥1200px | Larger hero art |

## 5. Motion

- **Scroll reveal:** `.reveal` fades and rises 18px over 0.6s via IntersectionObserver. It only applies when JS is running (`html.js`).
- **Header:** shadow appears on scroll.
- **FAQ:** expands over 0.3s.
- **Floating button:** pulses every 2.4s.
- **Reduced motion:** `prefers-reduced-motion: reduce` turns off all animation and transitions, and reveal content shows immediately.

## 6. Imagery

All imagery is original SVG in `assets/images/`:
- `hero.svg`
- `logo-full.png` and `logo-mark.png` (made from the supplied transparent PNG logo)
- three sample-format illustrations, labelled "Illustration"

`og-image.png` is 1200×630.

Replace the sample illustrations with genuine, permission-cleared handwriting photos (WebP, 800×600) when available.
