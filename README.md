# Movie Wrapped

A Spotify-Wrapped-style page for movies and TV, built from IMDb list exports (CSV). Everything runs in the browser.

https://ghmarsh.github.io/Movie-Wrapped/

The hosted site opens with Grant's lists from [`data/`](data). Visitors can:

- remove those files (×), or bring them back from **More → Restore**;
- import their own IMDb CSVs with **Import CSV** / **+**; they're kept only in that browser;
- compare with Grant: pick both people under **Who** for side-by-side stats.

## Updating the data

Add or replace CSVs in `data/` and push to `main`. The GitHub Action rebuilds and redeploys the site.

CSV conventions:
- Movie rewatches: add a note like "Twice" or "3 times".
- TV: list seasons like "Season 2, 3" and repeat a number for a rewatch.

## Deployment

`.github/workflows/deploy.yml` runs `scripts/build.mjs`, which:
- bundles `data/*.csv` into `default-data.js`;
- writes `config.js` from repository secrets;
- publishes `_site/` to GitHub Pages.

One-time setup in the repository:
- **Settings → Pages → Source:** GitHub Actions.
- **Settings → Secrets and variables → Actions:** add `TMDB_TOKEN`, `TMDB_KEY` and `OMDB_KEY`.

The keys are kept out of the repo, but a static site's keys can still be read in the browser by anyone who visits.

## Running locally

Copy `config.example.js` to `config.js`, add your keys, and open `index.html`. The local copy doesn't load `data/` automatically; import the CSVs instead.
