# YumHealth

A recipe site for simple, healthy cooking. Browse, search and filter recipes, then cook from a clear ingredient checklist and numbered steps.

**Live site: [yumhealth-gamma.vercel.app](https://yumhealth-gamma.vercel.app)**

## Features

- Search, category and dietary filters, a maximum cook time, and sorting by rating, cook time or calories
- Filters are kept in the URL, so a filtered view can be shared and the Back button works
- Recipe pages with quick facts, a tick-off ingredient list, estimated nutrition, numbered steps and related recipes
- Layouts for phone, tablet and desktop
- No account or server needed

The recipe ratings and nutrition figures are sample data, not real measurements.

## Built with

React 18, React Router 6, React-Bootstrap, plain CSS with custom properties, and self-hosted Playfair Display and Raleway fonts. Deployed on Vercel.

## Run it locally

```bash
git clone https://github.com/Shriya285/yumhealth_2026.git
cd yumhealth_2026
npm install
npm start
```

The site opens at http://localhost:3000. To make a production build, run `npm run build`.

## How it works

- **Recipe data** lives in `src/data/recipes.js`, so there is nothing to fetch.
- **Filtering and sorting** is one pure function in `src/data/filterRecipes.js`. The Recipes page reads its settings from the URL.
- **Related recipes** are scored in `src/data/relatedRecipes.js`: 2 points for the same category and 1 for each shared tag, with rating as the tiebreak.
- **Routing** is handled in the browser. `vercel.json` sends every address to `index.html`, so refreshing a page works.

## Project layout

```
src/
  App.js         routes
  App.css        colours, fonts and shared styles
  components/    pages and UI pieces
  context/       login state
  data/          recipes, FAQs and the filtering logic
server/          optional login server (Express and MongoDB)
```

## Login

The login and sign-up pages are on the site, but sign-in is switched off in the live demo.

The repo includes an Express and MongoDB server in `server/`, which the live site does not use. To try it, create a `.env` file in the project root with `MONGODB_URI` and `JWT_SECRET`, then run:

```bash
REACT_APP_AUTH_ENABLED=true npm run build
NODE_ENV=production node server/server.js
```

The app is then served at http://localhost:5000. Never commit the `.env` file.

## Credits

Food photos are from Unsplash. See [CREDITS.md](CREDITS.md).

Built by [Shriya Konduru](https://github.com/Shriya285).
