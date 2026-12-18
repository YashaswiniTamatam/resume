# Yashaswini T — Resume Website

A clean, responsive, print-ready resume website built with **React + Vite**, configured with an automated **GitHub Actions CI/CD** pipeline to deploy to **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

To edit resume details (skills, experience, links, or contact info), update [`src/data/resumeData.js`](./src/data/resumeData.js).

## Deploy to GitHub Pages (CI/CD DevOps Workflow)

1. **Create a new repository on GitHub** (for example: `yashaswini-resume` or `my-react-app`) and leave it empty (do not initialize with a README).

2. **Initialize Git and push your code** from this project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial resume website with GitHub Pages CI/CD"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages via GitHub Actions:**
   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.

4. **Watch your CI/CD pipeline run:**
   - Go to the **Actions** tab in your repository.
   - The workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) will automatically:
     1. **Install** exact dependencies (`npm ci`)
     2. **Lint** your code (`npm run lint`)
     3. **Build** the production bundle (`npm run build`)
     4. **Deploy** the `dist/` folder to GitHub Pages
   - Once complete, your live resume URL will appear at:
     `https://<your-username>.github.io/<your-repo-name>/`

Every future `git push` to `main` automatically rebuilds and updates your live website.
