# Pellora Salon & Day Spa — fictional demo site

This is a **portfolio demo** built by [Grok Sites](https://gs-groksites.pages.dev) to show what a small-business website can look like.

**Pellora Salon & Day Spa is a fictional business.** Rowanmere is a fictional town. The address, phone number, email, hours, prices, stylist names, and testimonials are samples for the demo only. Testimonials are labeled “Sample testimonial.” Prices and hours are marked as samples.

Live demo: https://gs-demo-salon.pages.dev
Cloudflare Pages project: `gs-demo-salon`
GitHub: `groksites-client-demo-salon`

Every page is `noindex, nofollow`. Do not present this salon as real.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, what to expect, six service tiles, the rooms, sample testimonials, gift-card teaser, visit teaser |
| `services.html` | Hair, color, nails, lashes, facials, and massage with **sample prices**, in a tabbed menu (accordion on small screens) |
| `gift-cards.html` | Gift-card placeholder (sample amounts and a form that sends nothing) |
| `gallery.html` | Photograph gallery with filters and a lightbox |
| `book.html` | Online booking placeholder in the style of Vagaro or Square Appointments (sample confirmation, nothing is reserved) |
| `about.html` | About & visit — studio note, sample hours, map placeholder, contact form |
| `404.html` | Custom not-found page (Cloudflare Pages serves it automatically) |
| `styles.css` | All styles. Colors are CSS variables in `:root` |
| `script.js` | Mobile menu, sample forms, services tabs, gallery, booking widget, footer year, scroll reveal |
| `images/` | Generated photos, saved as optimized WebP |
| `favicon.svg`, `og-image.jpg` | Icon and 1200×630 social preview |

Preview locally: `python3 -m http.server 8993` then open http://127.0.0.1:8993/

## How to edit

- **Colors:** change the CSS variables at the top of `styles.css` (`--ivory`, `--rose-deep`, `--gold`, and the rest).
- **Copy and hours:** edit the HTML page where the text appears. Hours are marked “Sample hours” on Home and About.
- **Menu and prices:** edit the lists in `services.html` and the `SERVICES` array in `script.js` (used by the booking widget). Keep the “Sample menu and prices” notice unless a live client has confirmed real prices.
- **Address, phone, email:** replace `14 Garden Walk`, `(555) 555-0129`, and `hello@pellora.example.com` on `about.html` and in the footer of every page. Phone is a `tel:+15555550129` link.
- **Photos:** replace files in `images/` (keep the same filenames, or update the `src` attributes). Prefer compressed WebP.
- **Contact, gift-card, and booking forms:** they are static. `script.js` shows a sample confirmation and sends nothing. Connect a form service or a scheduler such as Vagaro or Square Appointments before a real launch.
- **Fonts:** [Italiana](https://fonts.google.com/specimen/Italiana) for headings and [Manrope](https://fonts.google.com/specimen/Manrope) for body text, loaded from Google Fonts in each HTML file.

## Placeholders to replace for a real client

- Business name, city, and contact details
- Hours and menu prices (only after the client confirms them)
- Form backend, gift-card vendor, and online booking
- The map placeholder (a real embed, if the client wants one)
- Sample testimonials and sample stylist first names (use only real, approved details)
- `noindex` should stay on a demo; remove it only for a real launch (see the Grok Sites README pattern)

## Deploy (Cloudflare Pages)

Deploy only the site files (not `_preview/`, `.git`, or `images/src`; README is optional):

```bash
tmp=$(mktemp -d)
cp *.html *.css *.js favicon.svg og-image.jpg "$tmp"
cp -R images "$tmp/images"
rm -rf "$tmp/images/src"
cd "$tmp" && mkdir -p node_modules/.cache
npx --yes wrangler@3 pages deploy . --project-name gs-demo-salon --branch main --commit-dirty=true
```

Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the environment.
