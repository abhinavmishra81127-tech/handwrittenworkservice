# Handwritten Work Services: Landing Page

A static site (HTML5, CSS3, vanilla JS). It has no framework, no build step and no external runtime dependencies. Fonts are self-hosted.

```
index.html             Landing page (13 sections)
privacy-policy.html    Privacy Policy draft (placeholders flagged)
terms.html             Terms of Use draft (placeholders flagged)
css/style.css          Tokens, base, components
css/responsive.css     Breakpoints
js/main.js             TELEGRAM_URL, nav, FAQ, smooth scroll, reveal, CTA tracking hooks
js/tracking.js         META_PIXEL_ID, consent banner, UTM capture, Meta events
assets/images/         logo-full.png, logo-mark.png (from supplied logo), hero.svg, sample-*.svg, og-image.png
assets/icons/          favicon-32.png, apple-touch-icon.png, telegram.svg
assets/fonts/          Inter (variable), Poppins 600/700 (latin WOFF2)
robots.txt, sitemap.xml, .htaccess
DESIGN-SYSTEM.md       Reference analysis + tokens/components
```

## Configuration

| What | Where |
|---|---|
| Telegram link | `TELEGRAM_URL` in `js/main.js`. It is also hardcoded in `index.html` so links work without JS. Change both, e.g. search and replace `t.me/+A_4EDb5TDJY1Y2E1`. |
| Meta Pixel | `META_PIXEL_ID` in `js/tracking.js` (digits only). While empty, the pixel and the consent banner stay off. |
| Project cards | `index.html`, inside the `#projects` section. Each field is one `<dd>`. Replace "Confirmed in writing" only with verified terms. |
| Logo | Made from the supplied logo: `logo-mark.png` is the header emblem (next to an HTML wordmark) and `logo-full.png` is the footer and schema logo. |
| Sample photos | Replace `assets/images/sample-*.svg` with genuine samples and update the alt text and captions. |

## Tracking events

| Event | When it fires |
|---|---|
| `PageView` | After consent |
| `ViewContent` | Once, when the project section is 30% visible. It is queued until consent. |
| `Contact` + `TelegramClick` (custom, with `cta_location`) | On every Telegram CTA. **This means someone clicked a link. It is not a confirmed lead or join.** |
| `Lead` | Never fired by this site. Fire it only from an independently verified lead. |

UTM tags (`utm_source` … `utm_id`) are kept in `sessionStorage`, sent with events and carried onto internal page links. No personal data is collected.

## Local preview

The server is already running in the Claude session at **http://localhost:8000/**. Otherwise:

- In PowerShell: `npx serve .`. That needs Node, which is not installed on this PC. Python here is only the Microsoft Store shortcut.
- Or use the VS Code **Live Server** extension: right-click `index.html` and choose **Open with Live Server**.

## Deploy to Hostinger (manual, after the launch blockers are cleared)

1. In hPanel, go to **Websites → Manage → File Manager → `public_html/`**.
2. Upload everything, including the hidden `.htaccess` file, keeping the folder structure. `index.html` must sit directly in `public_html/`.
3. In **Security → SSL**, install the free SSL. `.htaccess` already forces HTTPS and the non-www domain.
4. Visit the site and test the Telegram buttons, the FAQ, the mobile menu and both legal pages.
5. In Google Search Console, add the property and submit `https://handwrittenworkservice.com/sitemap.xml`.
6. Run PageSpeed Insights on mobile and desktop. The targets are LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms, Performance 90+ and SEO 95+. These are targets, not guaranteed scores.
7. Check the social preview in the Meta Sharing Debugger.

## Launch blockers

- [ ] Operator legal name and address. The footer, privacy page and terms page still show `[OPERATOR LEGAL NAME]`.
- [ ] ® symbol. The supplied logo image contains ®. Confirm the trademark is registered, or get a logo version without it. The site text does not use ®.
- [ ] Ownership of the Telegram link and domain.
- [ ] Written project terms: eligibility, payment schedule and evaluation per project.
- [ ] Verified fee and refund policy (FAQ and terms).
- [ ] Privacy and terms reviewed by a professional (DPDP Act 2023 / IT Rules).
- [ ] Meta dataset ID. Also decide whether ads must run under Meta's **Employment** special ad category.
- [ ] Ad creatives match the page: no salary, advance, fee or guarantee claims.
- [ ] Genuine handwriting samples (optional; the current ones are labelled illustrations).
