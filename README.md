# Ebn Al Yafei Medical Centre website

This is a static website for cPanel hosting. It does not need a build step, backend, or package installation.

## Pages

- `index.html` — home
- `about.html` — about the centre
- `services.html` — medical and dental services
- `location.html` — address and Google Maps

Each page links to the shared `styles.css` and `script.js` files. Shared styles and behavior should be edited there rather than copied into page files.

## Assets

Keep the `assets` folder and `favicon.svg` alongside the HTML files. Page images are stored in `assets`.

## English and Arabic

The language switch uses the `lang` query parameter to keep the selected language when navigating between pages. For translated text, add `data-en` and `data-ar` attributes to the element. Keep its default English text between the tags.

## cPanel deployment

Upload all four HTML pages, `styles.css`, `script.js`, `favicon.svg`, and the complete `assets` folder into `public_html`. Open `index.html` to view the site. Google Fonts and the embedded map require an internet connection.

## Adding a page

Create another HTML file using an existing page as a starting point. Add its link to the navigation in each page, set `aria-current="page"` on that page's navigation link, and reuse `styles.css` and `script.js`.
