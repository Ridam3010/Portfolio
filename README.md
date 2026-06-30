# Ridam Baranwal — Portfolio

A personal developer portfolio showcasing projects, skills, education, and profiles.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
```

## Deployment to GitHub Pages

Follow these step-by-step instructions to deploy your portfolio to GitHub Pages:

### Step 1: Initialize Git & Connect to GitHub
If you haven't initialized git or created a repository yet, run:
```bash
git init
git add .
git commit -m "Initial commit"
```
Create a new public repository on GitHub (e.g. named `Portfolio`), then run:
```bash
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Install the Deployment Tool
Install the `gh-pages` helper package in your project:
```bash
npm install --save-dev gh-pages
```

### Step 3: Configure `vite.config.ts`
Open [vite.config.ts](file:///c:/Users/ridam/Downloads/portfolio/vite.config.ts) and add the `base` property:
* **Default GitHub URL** (e.g. `https://username.github.io/repo/`): Set `base: "/YOUR_REPO_NAME/"`
* **Custom Domain** (e.g. `yourdomain.com`): Set `base: "/"`

```typescript
export default defineConfig(() => {
  return {
    base: "/YOUR_REPO_NAME/", // Add this line here
    plugins: [react(), ...],
    ...
```

### Step 4: Configure `package.json`
Open [package.json](file:///c:/Users/ridam/Downloads/portfolio/package.json) and add:
1. A `"homepage"` field at the top level:
   ```json
   "homepage": "https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME",
   ```
2. Two new scripts inside the `"scripts"` block:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

### Step 5: Build and Deploy
Deploy your portfolio using:
```bash
npm run deploy
```
This command automatically builds the static production bundle and pushes it to a new `gh-pages` branch on GitHub.

### Step 6: Configure Pages on GitHub
1. Go to your repository on GitHub.
2. Navigate to **Settings** -> **Pages**.
3. Under **Branch**, select `gh-pages` and click **Save**.

