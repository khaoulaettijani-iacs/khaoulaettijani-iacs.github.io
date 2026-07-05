# Khaoula Ettijani — Portfolio (v1)

Static site, no build step. Open `index.html` locally or push straight to GitHub Pages.

## File map
```
index.html        structure + all static bilingual copy (data-en / data-fr attributes)
css/styles.css     design tokens + layout
data/data.js       ALL editable content — projects, labs, CTF, certs, skills, experience
js/app.js          rendering engine — reads data.js, paints the page, handles EN/FR toggle
```

## Monthly update — you only ever touch `data/data.js`
Nothing else needs to change for routine updates. Open the file, find the right array, edit or add an object, save, push.

**Checklist**
- [ ] Add this month's project update (edit description / bump `status` if it moved: `planned` → `in_progress` → `completed`, or → `rebuilding`)
- [ ] Add any new labs to the `labs` array
- [ ] Add any new CTF write-up to the `ctf` array
- [ ] Update `certifications` (move an entry between `planned` / `in_progress` / `completed`)
- [ ] Bump a skill's `level` only if there's a concrete artifact behind the change
- [ ] Swap `cv_en` / `cv_fr` links if you exported a new CV version
- [ ] Check `SENTRA`'s `note` field — remove it once your PFE supervisor clears the repo for public visibility, and flip `links.github` from `"#"` to the real URL

## Before going live
Replace these placeholders in `data/data.js`:
- `email` (currently `[YOUR EMAIL]`)
- `cv_en` / `cv_fr` (link to hosted PDF, e.g. in the repo itself: `/cv-en.pdf`)
- Any `[DATE]`, `[ETA]`, `[PERIOD]`, `[HOST ORGANIZATION]` placeholders in `labs`, `certifications`, `experience`
- Project `links.github` values currently set to `"#"`

## Deployment — GitHub Pages (recommended)
Recommended because: it's free, it's the natural home for a repo you're already actively committing to, it requires no build step with this plain HTML/CSS/JS stack, and `khaoulaettijani-iacs.github.io` already exists as your namespace.

1. If this isn't already your `<username>.github.io` repo, copy these files into that repo's root (or into it directly if you're updating what's already there).
2. Commit and push to the `main` branch.
3. In the repo settings → **Pages**, set source to `main` branch, root folder.
4. Your site is live at `https://khaoulaettijani-iacs.github.io/` within a few minutes.
5. For future updates: edit `data/data.js`, commit, push — no build step, it's live as soon as GitHub Pages redeploys (~1 minute).

### Alternative: Vercel or Netlify
Only worth it if you later add a build step (e.g. migrate to React/Vite) or want preview URLs per branch. For a static site like this, either just works by pointing at the repo with no build command and `/` as the output directory. Given you're not using a framework yet, GitHub Pages is simpler and keeps everything in one place recruiters already expect to find (your GitHub profile).

## If you later migrate to React + Vite + Tailwind
The `data/data.js` file is already shaped like the arrays you'd import into React components (`SITE.projects.map(...)`, etc.) — porting it means turning each render function in `app.js` into a component that maps over the corresponding array, with Tailwind classes replacing `css/styles.css`. Not necessary for v1; recommended only once you want component reuse across more pages (e.g. individual project case-study pages) or SSR for SEO.
