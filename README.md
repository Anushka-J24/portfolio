# Anushka · portfolio homepage

A plain static website: HTML, CSS and JavaScript. No build step, no server code.
Open `index.html` in a browser to see it, or put the whole folder online with one of the free options below.

## What's in the folder

| Path | What it is |
| --- | --- |
| `index.html` | The homepage |
| `css/style.css` | All styles (Rose Chrome colours, Unbounded and Inter Tight fonts) |
| `js/main.js` | Scroll animation, the 3D laptop and its screens |
| `vendor/` | three.js (3D) and Lenis (smooth scroll), both MIT licensed, see `LICENSES.txt` |
| `assets/` | Favicon, app icon and the preview image shown when the link is shared |

## Before you go live

1. **Email:** the contact email is set in `index.html` (3 places) if you ever need to change it.
2. Optional: when you have your own domain, add it to the `og:image` line as a full address, for example `https://yourname.com/assets/og-image.png`, so link previews work everywhere.

## Free hosting option 1: Netlify Drop (easiest, about 2 minutes)

1. Go to https://app.netlify.com/drop
2. Drag this whole `website` folder onto the page.
3. You get a link ending in `.netlify.app`.
4. Sign up or log in (free) to claim the site. Until you do, Netlify protects the link with a temporary password.
5. In the site settings you can rename it, for example `anushka.netlify.app`, or connect your own domain.

To update later, drag the folder onto the site's **Deploys** page again.

## Free hosting option 2: GitHub Pages

1. Create a **public** repository on GitHub, for example `portfolio`. (Free accounts need a public repository for Pages.)
2. Upload everything inside this folder so that `index.html` sits at the top of the repository.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://<your-username>.github.io/portfolio/`.

## Other free options

Cloudflare Pages and Vercel also host static folders for free if you prefer them.

## Editing tips

- Colours are at the top of `css/style.css` (`--v` is the pink accent, `--ink` is the text colour).
- The five service steps and their wording are in `index.html` (look for `class="cap"`) and the service cards are in `js/main.js` (`cardsData`).
- People who turn on "reduce motion" on their device get a calm version with no movement.
- If a device can't run 3D, the page still works and shows a soft pink glow instead of the laptop.
