# Panda Tarapith

React + Vite + TypeScript + Tailwind CSS website with WhatsApp inquiry integration.

## 1. Fill in your content

Edit `src/config/site.ts` and replace every `[PLACEHOLDER]` and `COUNTRY_CODE_AND_NUMBER_ONLY`:

- `whatsappNumber`: country code and number, digits only (e.g. `919876543210`)
- `panda`: name, lineage, services, languages, hours, location
- `devotionalLines`: your five lines
- `socials`: your YouTube, Instagram, and Facebook URLs

## 2. Add media

- Put your 30-second video at `public/videos/tarapith-promo.mp4`
- Put a poster image at `public/images/tarapith-poster.jpg` (shown before the video loads)

Keep the video compressed (ideally under 20 MB) so the site loads quickly on mobile.

## 3. Run locally

```bash
npm install
npm run dev
```

## 4. Deploy free on GitHub Pages

1. Create a public GitHub repository (e.g. `panda-tarapith`) and push this code to its `main` branch.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/deploy.yml` and publishes the site at
   `https://<username>.github.io/<repo-name>/`.

Put images and videos in `public/` (not `src/`) so the relative paths in `site.ts` resolve correctly.
