# Mark Francis Flores — WordPress Developer Portfolio (Sample Foundation)

A fast, zero-build static portfolio website ready to host for free on **GitHub Pages** (or Cloudflare Pages / Netlify).

## Files

- `index.html` — Semantic page structure (Hero, Capabilities, Portfolio Showcase + Client Directory, Tech Stack, Experience/Education, Contact, Project Modal)
- `styles.css` — Responsive CSS layout with light/dark theme variables
- `script.js` — Project data, category filter, client domain search, accessible modal, clipboard copy, and static `mailto:` contact form

## Previewing Locally

Open `index.html` directly in your browser, or run a lightweight local server from this directory:

```powershell
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Next Steps to Customize

1. **Featured Projects (`script.js`):** Replace the sample summaries, builder tags, and modal details in `FEATURED_PROJECTS` with your exact stack (e.g., Bricks, Breakdance, Oxygen, Elementor, WooCommerce, LearnDash) and add real screenshots in an `assets/` folder.
2. **Client Directory (`script.js`):** Review `ALL_CLIENT_SITES` (deduplicated from your resume) and remove or add URLs as needed.
3. **Profile Links (`index.html`):** Replace the placeholder GitHub and LinkedIn links in the `#contact` section.
4. **Contact Form:** Currently opens the visitor's email client via `mailto:`. For direct form submissions on GitHub Pages, connect the form `action` to a free service like Formspree or Web3Forms.

## Deploying Free to GitHub Pages

1. Create a GitHub repository named `<your-username>.github.io` (or any repo name like `portfolio`).
2. Push `index.html`, `styles.css`, and `script.js` to the `main` branch.
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**, pick `main` / `/ (root)`, and click **Save**.
5. Your site will be live at `https://<your-username>.github.io/` (or `https://<your-username>.github.io/<repo-name>/`).
