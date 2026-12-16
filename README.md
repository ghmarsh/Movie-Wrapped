# Movie Wrapped

A Spotify-Wrapped-style page for movies and TV, built from IMDb list exports (CSV) or a Letterboxd export. Everything runs in the browser.

https://ghmarsh.github.io/Movie-Wrapped/

The hosted site opens with Grant's lists from [`data/`](data). Visitors can:

- remove those files (×), or bring them back from **More → Restore**;
- import their own IMDb CSVs or Letterboxd export with **Import files** / **+**; they're kept only in that browser;
- compare with Grant: pick both people under **Who** for side-by-side stats.

## Letterboxd

Export from **Letterboxd → Settings → Data → Export your data**, then import the ZIP, or `diary.csv` (plus `ratings.csv`, optionally).

- Each diary entry counts as one watch on its Watched Date. Films marked watched without a diary entry have no date and are not counted.
- Star ratings count as 2 points each, on IMDb's 1–10 scale.
- Each film is matched to its IMDb ID by a TMDb search on title and year, so a TMDb key is needed. Facts come from an IMDb list with the same film if one is loaded; otherwise runtime, genres and release date come from TMDb, and the IMDb rating from OMDb.
- Films that can't be matched still count as watches; the status bar lists them.
- If someone imports both an IMDb list and a Letterboxd diary, a watch of the same film within a day is counted once.
- The Letterboxd community rating isn't available (no public API).

## Updating the data

Add or replace CSVs in `data/` and push to `main`. The GitHub Action rebuilds and redeploys the site.

`data/` can also hold a Letterboxd `diary.csv` and `ratings.csv`. Other CSVs, such as Letterboxd's `profile.csv` (it has an email field), are skipped by the build and never published. It's still best not to commit them.

CSV conventions:
- Movie rewatches: add a note like "Twice" or "3 times".
- TV: list seasons like "Season 2, 3" and repeat a number for a rewatch.

## Deployment

`.github/workflows/deploy.yml` runs `scripts/build.mjs`, which:
- bundles the IMDb lists and Letterboxd diary/ratings in `data/` into `default-data.js`;
- writes `config.js` from repository secrets;
- publishes `_site/` to GitHub Pages.

One-time setup in the repository:
- **Settings → Pages → Source:** GitHub Actions.
- **Settings → Secrets and variables → Actions:** add `TMDB_TOKEN`, `TMDB_KEY` and `OMDB_KEY`.

The keys are kept out of the repo, but a static site's keys can still be read in the browser by anyone who visits.

## Running locally

Copy `config.example.js` to `config.js`, add your keys, and open `index.html`. The local copy doesn't load `data/` automatically; import the CSVs instead.
