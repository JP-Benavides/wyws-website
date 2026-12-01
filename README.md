# Sleep Around the World

Explore 15 locations and a separate global climate review from Emily Badin’s lecture *The Evolution of Sleep 3: Cultural Differences*. The atlas opens with a full-width map. Select a glowing point or choose a country from the location list to open its story card. Each card explains a finding and why it matters. Its source link opens the corresponding lecture and study references under Sources.

## Run locally

Install Node.js 22.12 or later, then run the following commands in the project directory.

```sh
npm ci
npm run dev
```

Open the local URL that Vite prints. To build and preview the static site, run the following commands.

```sh
npm run build
npm run preview
```

The production files are in `dist/`. All map and story assets are included in the build. Geographic boundaries come from the public-domain Natural Earth 1:110m Admin 0 dataset.
