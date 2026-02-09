# Geeky Punks Valencia Workshop Landing Page

## What this is
A fast, single-page landing page for the **Geeky Punks** workshop in Valencia.
It uses plain HTML, CSS, and JavaScript, so it can be hosted directly on GitHub Pages with no build step.

## Project files
- `index.html` - page content in English, Lithuanian, and Spanish.
- `register.html` - confidential registration form (EN/LT/ES) that sends via email.
- `styles.css` - layout, colors, typography, responsive styles.
- `script.js` - EN/LT/ES toggle logic and language persistence.
- `LICENSE` - MIT license.

## How to edit text
1. Open `index.html`.
2. Edit English copy inside `<article class="lang-panel" data-lang="en">`.
3. Edit Lithuanian copy inside `<article class="lang-panel" data-lang="lt">`.
4. Edit Spanish copy inside `<article class="lang-panel" data-lang="es">`.
5. Save and refresh the page.

## Update workshop details (date, time, location, tickets, price)
1. In `index.html`, find the **Valencia workshop details** section in each language.
2. Replace `TBA` values for Date, Time, Location, Tickets, and Price.
3. If you later get a ticket URL, you can optionally make the Tickets value a link by wrapping it in an `<a>` tag.

## Registration form email
Registrations are sent to `leon@geekypunks.com` via the visitor's email app (a `mailto:` link).\n+If you need to change the destination address, edit `registrationEmail` in `script.js`.

## How to publish with GitHub Pages
1. Push this project to a public GitHub repository.
2. In GitHub, open the repository and go to **Settings -> Pages**.
3. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
4. Save. Your site will be published at `https://<username>.github.io/<repo-name>/`.

## Optional custom domain
1. In repository **Settings -> Pages**, set **Custom domain**.
2. Add a `CNAME` file in the repo root containing your domain (for example `workshop.example.com`).
3. Update your DNS records to point to GitHub Pages.
