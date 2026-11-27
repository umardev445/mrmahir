# MR MAHIR website

A portable, mobile-first product catalogue. No prices, shopping cart, payment processing, trackers or account registration.

## Open the site

Open `index.html` after extracting the downloadable ZIP. No installation or build step is required. In the development repository, the ready website is inside `dist/`.

The site includes the homepage, three product pages, privacy page and a custom 404 page. Images and fonts are included locally.

## Contact details

- WhatsApp and telephone: **+92 314 2299397**
- Location: the Google Maps link supplied by the owner.
- The full written street address has not been supplied or verified. It is intentionally not invented.
- To add the street address, edit the `address` field in `site-config.js`. All contact sections will show it automatically.
- Future changes to phone and Maps links can also be made in `site-config.js`. If a number is changed, update the HTML and structured-data copies as well for visitors with JavaScript disabled and search engines.

## Set the final domain before launch

The included absolute SEO URLs currently point to the private review site. A private review cannot appear in public Google Search.

Once you own the final public domain, run:

```text
python configure-domain.py https://YOUR-CONFIRMED-DOMAIN
```

This updates canonical links, social metadata, structured data, sitemap.xml and robots.txt. Do not use a domain that you do not control. The domain printed on the reference packaging was not assumed to be owned.

Upload the ready files, keeping `index.html` and `assets/` at the root of the published website. Connect the domain through the selected host. Verify the public domain in Google Search Console, submit `/sitemap.xml`, and request indexing. Search indexing and ranking are not guaranteed.

Code can be stored in GitHub. GitHub Pages has restrictions on hosting online businesses and websites primarily facilitating commercial transactions; select a host whose permitted use fits the business. No GitHub account, domain registration or DNS changes were made by this delivery.

## Design and product assets

Forest green, warm gold and ivory follow the supplied product branding. The product visuals and logo were cleaned from owner-provided references using image generation, then encoded as WebP for faster loading. The images depict the supplied packaging and should be compared with actual retail packaging before public launch.

Asset paths: `assets/cream.webp`, `assets/serum.webp`, `assets/wash.webp`, `assets/logo.webp`.

Prompts: clean the supplied cream carton and serum carton to premium studio cutouts while preserving their names, proportions and printed design; isolate the supplied face-wash tube while preserving its label; extract and restore the existing crowned M logo. All four requests used the built-in image generation editor and a transparent background.

No clinical results, certifications, customer reviews or sales statistics have been invented. Full ingredients and use information should be confirmed from actual packaging.

## Development source

The source repository includes `build.py`, which generates `dist/` using the Python standard library. To rebuild for an approved public domain, set `PUBLIC_ORIGIN` and run `python build.py`. Ensure any contact changes are also updated in the generator. Do not rebuild an extracted download: the download is the already-built static website.

## Verification completed

- Inspected the desktop page and mobile layouts at 390, 360 and 320 CSS pixel frame widths.
- Checked the mobile menu, product enquiry link, FAQ accordion and contact layout.
- Checked internal files and anchors, single main headings, and absence of prices.
- Checked JavaScript syntax and loaded product images.

## Fonts

The included DM Sans and Cormorant Garamond fonts are from Google Fonts and use the SIL Open Font License. License files are included with the font assets.
