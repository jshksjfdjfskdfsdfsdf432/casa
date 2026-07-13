# Casa Memoria — GitHub Pages & Vercel Ready

## Publish to GitHub Pages

1. Open GitHub Desktop.
2. Commit all files.
3. Click **Publish repository**.
4. Open the repository on GitHub.
5. Go to **Settings → Pages**.
6. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/(root)**
7. Click **Save**.
8. Wait 1–3 minutes for the site link.

Important:
- Keep `index.html` in the repository root.
- Keep the `assets` folder beside `index.html`.
- The `.nojekyll` file is required and already included.

## Publish to Vercel

### Fastest method

1. Go to Vercel.
2. Click **Add New → Project**.
3. Import your GitHub repository.
4. Framework Preset: **Other**
5. Root Directory: leave as repository root.
6. Build Command: leave empty.
7. Output Directory: leave empty.
8. Click **Deploy**.

The included `vercel.json` handles:
- Clean URLs
- Security headers
- Static route fallback

## Local preview

Do not open files from inside the ZIP.

Extract the folder first, then run:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

## Files required for deployment

- `index.html`
- `404.html`
- `.nojekyll`
- `vercel.json`
- `assets/css/styles.css`
- `assets/js/main.js`

## Placeholder content to replace

- Venue name
- Contact details
- Address
- Social media links
- Pricing
- Guest capacities
- Testimonials
- Google Maps placeholder
- Internet placeholder images
