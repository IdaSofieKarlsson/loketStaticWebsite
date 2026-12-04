# Hyresrättsföreningen Loket – website

Static website for Hyresrättsföreningen Loket (Påarp, Helsingborg).
Semantic HTML5, one external CSS file (flexbox only), vanilla JavaScript.

## Features
- Responsive layout for desktop, tablet and mobile (hamburger menu on mobile)
- Click-to-open dialogs for news and board members (native `<dialog>`)
- Scrollable news list, subpages for the bylaws and the venue

## Structure
- `index.html`, `pages/` – the pages
- `styles/styles.css` – all styling
- `scripts/` – `nav.js` (menu), `nyheter.js` (news), `styrelse.js` (board)
- `images/` – logo (`lok_bild.jpg`, add your own), favicons, silhouette

## Run locally
The scripts are ES modules, so open the site through a local server
(e.g. the VS Code "Live Server" extension), not by double-clicking the file.

## Deploy
Deployment on Github pages: [https://idasofiekarlsson.github.io/loketStaticWebsite/index.html]
