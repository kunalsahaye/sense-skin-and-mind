# Sense Skin & Mind - Premium Wellness Clinic

A high-end, editorial-style wellness clinic website built with React, Vite, and Tailwind CSS.

## 🚀 Deployment to Netlify

This project is pre-configured for seamless deployment to **Netlify** via **GitHub**.

### Step 1: Push to GitHub
1. Create a new repository on GitHub.
2. Push your code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

### Step 2: Connect to Netlify
1. Log in to [Netlify](https://app.netlify.com/).
2. Click **"Add new site"** > **"Import an existing project"**.
3. Select **GitHub** and authorize Netlify.
4. Choose your repository.
5. Netlify will automatically detect the settings from `netlify.toml`:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
6. Click **"Deploy site"**.

### Step 3: Configure Environment Variables (Optional)
If you have any API keys (like `GEMINI_API_KEY`), add them in the Netlify dashboard:
**Site settings** > **Environment variables**.

## 🛠️ Tech Stack
- **React 19**
- **Vite**
- **Tailwind CSS 4**
- **Framer Motion** (for animations)
- **Lenis** (for smooth scrolling)
- **Lucide React** (for icons)

## 📜 License
Private.
