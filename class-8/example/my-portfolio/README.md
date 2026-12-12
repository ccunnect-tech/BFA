# Portfolio Website

A one-page portfolio built with React and Vite, ready to deploy on Vercel.

## Run it

You need Node.js 22.12 or newer. In this folder:

```text
npm install
npm run dev
```

Open the address it prints, normally `http://localhost:5173`. Stop it with `Ctrl+C`.

## Make it yours

- Change your details in `public/data/portfolio.json`.
- Rename your resume to `resume.pdf` and put it in `public/data/`.

The site is public, so do not add your phone number or home address.

## Deploy on Vercel

1. If this folder is inside the course folder, copy it somewhere else first (not `node_modules` or `dist`).
2. In GitHub Desktop: **File > Add Local Repository**, **create a repository**, **Publish repository**.
3. At vercel.com, choose **Continue with GitHub**.
4. **Add New > Project**, then **Import** your repository.
5. Check the settings (Vercel normally fills them in), then click **Deploy**:

   | Setting | Value |
   |---|---|
   | Framework Preset | Vite |
   | Root Directory | `./` |
   | Build Command | `npm run build` |
   | Output Directory | `dist` |
   | Install Command | `npm install` |

6. Open your `.vercel.app` link.

To update the site later: **Commit to main**, then **Push origin**. Vercel deploys it by itself.
