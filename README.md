<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1KG2ZGsy1SRrOWzWfIA4Cfs8L3GyNCnkV

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` to your Gemini API key.
3. Run the app:
   `npm run dev`

## Deploying publicly

You can host this Vite React app on a public GitHub repository or GitHub Pages.

1. Ensure your local repo is clean and create a public repo on GitHub.
2. Copy `.env.example` to `.env.local` and add your `GEMINI_API_KEY` (do **not** commit the `.env.local` file).
3. If you deploy to GitHub Pages (which serves from a subpath), set the base path in your `.env` file:
   ```
   VITE_BASE_PATH=/your-repo-name/
   ```
4. Build the project:
   `npm run build`
5. Commit the code and push to your public repo.
6. For GitHub Pages, enable Pages in your repo settings and serve the `dist/` output from the `main` branch (or from a `gh-pages` branch using your preferred workflow).
