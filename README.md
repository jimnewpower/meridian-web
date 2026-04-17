# meridian-web

Minimal Heroku-ready web application scaffold for the Meridian geothermal site.

## Structure

```text
public/
  index.html          Landing page copied from the provided HTML
  assets/
    css/              Future extracted stylesheets
    js/               Future client-side scripts
    images/           Future static images and media
src/
  server/
    index.js          Express server for local and Heroku runtime
Procfile              Heroku process definition
app.json              Heroku app metadata
package.json          Node runtime and scripts
```

## Local development

```bash
npm install
npm run dev
```

The app serves the landing page at `http://localhost:3000`.

## Heroku deployment

```bash
heroku create
git push heroku main
```

Heroku will detect the Node app, install dependencies, and run `npm start`.
