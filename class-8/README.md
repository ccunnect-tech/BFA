# Class 8: deploy your portfolio and finish the course

Slides: [`docs/class-8-slides.pptx`](docs/class-8-slides.pptx)
Project: [`example/my-portfolio`](example/my-portfolio)
Homework: [`homework/README.md`](homework/README.md): put **your** portfolio online and send the link

Today the portfolio from Class 7 goes on the internet with a real link, using **GitHub** and **Vercel**
(free, with a `your-name.vercel.app` address, no domain to buy).

The project is the Class 7 portfolio, made ready to deploy: **all its content is now in one folder,
[`public/data/`](example/my-portfolio/public/data)**: `portfolio.json` (all the text, skills, projects
and links) and `resume.pdf` (a dummy resume).

## Run it

```
cd class-8/example/my-portfolio
npm install
npm test
npm run build          # makes the dist folder
npm run preview        # open the address it prints
```

## Slide by slide

| Slide | Topic | Where it is in the project |
|---|---|---|
| 4 | Put your site on the internet | [`README.md`](example/my-portfolio/README.md#deploy-on-vercel) |
| 5 | Step 1: get it ready | [`portfolio.json`](example/my-portfolio/public/data/portfolio.json), [`resume.pdf`](example/my-portfolio/public/data/resume.pdf) |
| 6 | Step 2: push to GitHub | [`.gitignore`](example/my-portfolio/.gitignore) |
| 7 | Step 3: deploy on Vercel | [`README.md`](example/my-portfolio/README.md#deploy-on-vercel) |

## What changed since Class 7

- `src/data/portfolioData.js` and `public/data/projects.json` are gone. Everything is in `public/data/portfolio.json`.
- New custom hook [`src/hooks/usePortfolio.js`](example/my-portfolio/src/hooks/usePortfolio.js) loads it. `App.jsx` shows
  "Loading", an error, or the page, and passes each section its part.
- The resume moved from `public/resume.pdf` to `public/data/resume.pdf`.
