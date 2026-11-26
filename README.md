# statnusa

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Andri172/statnusa/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Andri172/statnusa/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

StatNusa is a national statistics portal for Indonesia, built as plain static files with no build step and no network requests. Five pages, each reached from the navigation:

- **Overview** — six headline indicators with sparklines (population, GDP, growth, inflation, poverty, unemployment), census population bars, a growth chart, the five largest provinces and the country at a glance.
- **Population** — totals from the 2020 census and the mid-2024 estimate, growth since 1971, and a full age pyramid.
- **Economy** — GDP and per-capita cards, the sector donut, monthly inflation for 2024, and the leading export commodities.
- **Provinces** — all 38 provinces in a searchable, sortable table (population, share, area, density) plus a two-province comparison tool.
- **About the data** — sources (BPS releases), reading notes, rounding and definitions.

Every figure is computed in the browser from one data file (`app/data.js`), so totals, shares and densities agree across pages. The hand-in program, `main.ts`, copies `app/` and `screenshots/` to the output directory and writes the dossier with the vendored `vendor/makefun-frontend.ts` library, unchanged.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=tv86zvxh&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
