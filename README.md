# Viaworks Lab website

Website for **Viaworks Lab**: plug-and-play PCB modules (buck/boost converters, ESP32 shields, Li-ion/LiPo BMS boards) designed in India, plus custom PCB design.

Plain HTML, CSS and JavaScript. No build step, no framework.

## Folder map

| Folder | What lives there |
|---|---|
| `/` (`index.html`) | Home page |
| `products/` | Product catalog with filters and the product detail pop-up |
| `custom-design/` | Custom PCB process and the request form |
| `about/` | Company story and founders strip |
| `team/` | Founder cards |
| `faq/` | FAQ, shipping and returns |
| `contact/` | Every contact channel |
| `assets/css/` | One shared stylesheet for all pages |
| `assets/js/` | Shared script and the editable data files |
| `assets/images/` | Brand logos, product photos, team photos, misc images |
| `assets/videos/` | Product demos and tutorials |
| `assets/documents/` | Pinouts, guides and brochures (PDFs) |

Every folder has its own README explaining what goes in it.

## Common edits

- **Add or change a product:** edit `assets/js/data/products.js`.
- **Founder bios, photos, LinkedIn:** edit `assets/js/data/founders.js`, put photos in `assets/images/team/`.
- **Contact details:** phone, WhatsApp, LinkedIn and address placeholders are on `contact/index.html` (gold text) and in each page footer.
- **Header, banner or footer:** they are copied into every page's `index.html`, so change all seven.

## Run locally

```bash
npx serve .
```

Then open http://localhost:3000. Opening the HTML files directly also works, except that links between pages need a server.

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import this GitHub repo.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy. Every push to `main` redeploys automatically.

`vercel.json` gives clean URLs like `/products/`.

## Not done yet

- The request form emails info.viaworkslabs@gmail.com. Send one test request after deploying and click FormSubmit's activation link (see `custom-design/README.md`).
- Products are blank "coming soon" cards until launch. Phone, WhatsApp, LinkedIn and address are placeholders.
