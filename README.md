# Tse Samdandeleg — Portfolio

Two-page static portfolio in English, Japanese, and Mongolian.

- `index.html`: software projects and IT experience
- `experience.html`: teaching, internship, campus activities, and service roles
- `build-portfolio.cjs`: shared page templates and translated content
- `portfolio.css` / `portfolio.js`: presentation and language switching

## Edit and build

Edit the templates in `build-portfolio.cjs`, then run:

```sh
node build-portfolio.cjs
```

Prepare a deployment with:

```sh
node build-portfolio.cjs --deploy
```

This generates `dist/` with just the public website files. No package installation is required.

## Deployment

The existing Netlify project should remain connected to `Samdandlg/Portfolio`, production branch `main`. The checked-in `netlify.toml` supplies the build command and publish directory. Updating this existing project retains `https://smdnportfolio.netlify.app/`.

If the project uses manual deployments, upload the contents of `dist/` to that same Netlify project. Do not create a replacement Netlify project, which would receive a different default URL.

Agreed content and design requirements are in `PORTFOLIO_SPEC.md`.
