# Thavaram — தாவரம்

Bilingual (English / Tamil) website for **Thavaram Landscaping & Lawn Care**, Salem.
SvelteKit front end + Sanity CMS, with generated sikku-kolam line art throughout.

```
web/     SvelteKit 3 site (Svelte 5, GSAP + Lenis motion, i18n)
studio/  Sanity Studio (content editing + contact-form enquiries)
assets/  Original photos and logo used to build the site
```

> **Folder name note:** the `&` in this folder's path breaks npm's Windows `.cmd`
> shims, so every `package.json` script calls `node ./node_modules/...` directly.
> `npm run <script>` works as normal; just avoid `npx` inside this folder.

---

## 1. Website (`web/`)

```bash
cd web
npm install
npm run dev        # http://localhost:5173  (redirects to /en or /ta)
npm run check      # type-check
npm run build      # production build
```

It runs **without any configuration**: until a Sanity project is connected, the site
renders the bundled bilingual content in `src/lib/content/seed.ts` and the photos in
`static/images/`.

### Environment variables (`web/.env`)

| Variable | Needed for | Default |
| --- | --- | --- |
| `PUBLIC_SANITY_PROJECT_ID` | Reading content from Sanity | unset → seed content |
| `PUBLIC_SANITY_DATASET` | Sanity dataset | `production` |
| `SANITY_API_TOKEN` | Saving contact-form enquiries (server only, **Editor** token) | unset → enquiries are logged only |
| `PUBLIC_SITE_URL` | Canonical / hreflang / sitemap URLs | `https://thaavaram.co.in` |
| `SANITY_STUDIO_URL` | Where `/studio` sends editors | `https://thavaram.sanity.studio` |
| `GOOGLE_PLACES_API_KEY` | Live Google reviews (server only, Places API (New)) | unset → static reviews card |
| `GOOGLE_PLACE_ID` | The Thavaram Google Maps listing (`ChIJ…`) | unset → static reviews card |

Content is cached in memory for 60 s, so edits in the Studio appear within a minute.
If Sanity is unreachable, the site quietly falls back to the seed content.

### Website text & photos in Sanity

Every heading, paragraph, button label and list on the site (in English and Tamil) is
editable in the Studio under **Website text & photos**, one document per page (Home,
Studio, Services, Projects, Contact, and Menu/footer/SEO), along with the home hero photo
and the studio photos.

- The forms are generated from `web/src/lib/i18n/en.ts`; which section lives in which
  document is set in `web/src/lib/content/text-pages.ts`. A new string added to the
  dictionaries appears in the Studio after the Studio is redeployed (`npm run deploy`).
- Wrap words in `*asterisks*` for the gold italic accent in headings.
- An empty field falls back to the built-in text for that language, so leaving a Tamil
  box empty shows the built-in Tamil, never English.
- Changes appear on the site within about a minute (content cache).
- Screen-reader-only labels (`a11y`) and the language switch labels stay in code.

### Google reviews

With `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` set, the home page shows the live Google
rating, review count and the top 5 reviews (Places API (New) Place Details, fetched on the
server, cached for 1 hour per language). Without them, or if Google is unreachable, the page
shows the static reviews card instead. Google returns at most 5 reviews and picks them itself.

1. In Google Cloud Console: create a project, enable billing and **Places API (New)**.
2. Create an API key and restrict it to *Places API (New)* (API restrictions). Do not add a
   website restriction: the key is used from the server, not the browser.
3. Find the Place ID with the [Place ID finder](https://developers.google.com/maps/documentation/places/web-service/place-id)
   (search "Thavaram Landscaping").
4. Add both to `web/.env` and to the Vercel project's Environment Variables, then redeploy.

### Deploying to Vercel

The site uses `@sveltejs/adapter-vercel` (Node 24, Mumbai region `bom1`, configured in
`web/vite.config.ts`).

1. In Vercel, choose **Add New → Project** and import this GitHub repository.
2. Set **Root Directory** to `web`. This matters: the repository also contains `studio/`.
   The framework preset (SvelteKit), build command and output are detected automatically.
3. Under **Environment Variables**, add the variables from the table above
   (`PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET`, `SANITY_API_TOKEN`,
   `PUBLIC_SITE_URL`). They are read at runtime, so changing one needs a redeploy,
   not a code change.
4. Click **Deploy**. Every push to `main` then redeploys automatically.
5. Add the domain `thaavaram.co.in` under **Settings → Domains** and update the DNS
   records at your registrar as Vercel instructs.

Until the domain points to Vercel, canonical URLs and the sitemap still use
`PUBLIC_SITE_URL` (`https://thaavaram.co.in`). That is intended for production.

### How the languages work

- Every page lives under `/en/...` and `/ta/...` (`src/routes/[lang=lang]/`).
  `/` redirects using the visitor's saved choice (cookie), then their browser language.
- UI strings: `src/lib/i18n/en.ts` is the source of truth and `ta.ts` is type-checked
  against it, so a missing Tamil string fails `npm run check`.
- CMS fields are `{ en, ta }` objects. Tamil falls back to English when it's empty.
- Each page emits `hreflang` alternates, `<html lang>` is set server-side, and
  `/sitemap.xml` lists both languages.
- Tamil gets its own typefaces (Noto Serif Tamil / Anek Tamil) and looser line-heights
  (`:root:lang(ta)` in `src/app.css`).

### Where things are

| What | Where |
| --- | --- |
| Kolam generator (sikku mirror-curve, always one unbroken line) | `src/lib/kolam/sikku.ts` |
| Kolam drawing component (load / in-view / scroll-scrubbed) | `src/lib/components/Kolam.svelte` |
| Motion helpers (reveal, parallax, magnetic, count-up, word fill) | `src/lib/motion/` |
| Page transitions (kolam curtain, language-switch curtain) | `src/lib/components/RouteCurtain.svelte` |
| Contact form action (validation, honeypot, saves to Sanity) | `src/routes/[lang=lang]/contact/+page.server.ts` |
| Sanity query + mapping | `src/lib/server/content.ts` |

All motion respects `prefers-reduced-motion`, and content is never hidden if
JavaScript fails.

---

## 2. Sanity Studio (`studio/`)

```bash
cd studio
cp .env.example .env     # add SANITY_STUDIO_PROJECT_ID (create one at sanity.io/manage)
npm install
npm run dev              # http://localhost:3333
npm run import-seed      # one-time: imports all current site content + photos
npm run import-seed -- --only=slug-a,slug-b   # add new seed projects only, keeps Studio edits
npm run import-seed -- --text                  # create the Website text & photos documents (never overwrites)
npm run deploy           # hosts the Studio at https://thavaram.sanity.studio
```

The Studio is live at **https://thavaram.sanity.studio**, and the website's `/studio`
path (e.g. `https://thaavaram.co.in/studio`) redirects there. Editors sign in with their
Sanity account. Invite them from sanity.io/manage → Members. After schema changes, run
`npm run deploy` again.

Then:

1. Put the same project id in `web/.env` as `PUBLIC_SANITY_PROJECT_ID`.
2. The website reads Sanity from the server, so it needs no CORS entry. Only the Studio
   does: `http://localhost:3333` (usually added automatically) and the deployed Studio URL.
   Keep the dataset **public**, because the site reads content without a token.
3. To store enquiries, create an **Editor** API token and set it as `SANITY_API_TOKEN` in
   the website's environment. New enquiries appear under **Enquiries**, where you can
   track their status.

Document types: Site settings (singleton), Projects, Services, Testimonials, Clients
and Enquiries. Every text field has English and Tamil inputs side by side.

---

## 3. Before launch: content to confirm

- **Project names:** the seed uses descriptive working titles ("Courtyard Water
  Garden", "Campus Green Corridor"…). Replace them with real project and client names
  once the client approves.
- **Tamil copy:** written carefully, but it should be read by a native speaker,
  especially the headlines and service descriptions.
- **Testimonials:** none are included on purpose (no invented reviews). The site links
  to the real Google reviews. Add real quotes in the Studio and they appear on the home page.
- **Stats** (`3+ years`, `5.0 rating`, `6 sectors`): confirm with the client
  (`trust.stats` in `src/lib/i18n/*.ts`).
- **Photos:** all from the client's previous website and office. Higher-resolution
  originals, especially for the hero arch and project covers, will look sharper.
- **Address and phone:** taken from the current site. Confirm they are current.
