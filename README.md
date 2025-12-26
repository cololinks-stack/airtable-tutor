# Airtable Scripting Tutor

An interactive learning app to master Airtable scripting step by step.

## Features

- **Learn Mode** - Progressive lessons from basics to advanced
- **Help Mode** - Debug your scripts with targeted error analysis
- **Challenge Mode** - Hands-on practice problems with hints and solutions

---

## 🚀 Deploy for FREE (Pick One)

### Option 1: Vercel (Recommended - Easiest)

1. **Push to GitHub first:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/airtable-tutor.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign up with GitHub
   - Click **"New Project"**
   - Import your `airtable-tutor` repository
   - Click **Deploy** (settings auto-detected!)
   - Done! Get your free URL like `airtable-tutor.vercel.app`

### Option 2: Netlify

1. **Push to GitHub** (same as above)

2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com) and sign up
   - Click **"Add new site"** → **"Import an existing project"**
   - Connect to GitHub and select your repo
   - Build settings (auto-detected, but verify):
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click **Deploy**
   - Get your free URL like `airtable-tutor.netlify.app`

### Option 3: GitHub Pages (No Account Needed Beyond GitHub)

1. **Add GitHub Pages config to vite.config.js:**
   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/airtable-tutor/'  // Add this line (use your repo name)
   })
   ```

2. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy script to package.json:**
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to your repo → Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `root`
   - Your URL: `https://YOUR-USERNAME.github.io/airtable-tutor/`

---

## 💻 Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

---

## 📁 Project Structure

```
airtable-tutor-app/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── index.css
    └── App.jsx      # Main tutor component
```

---

## 🔗 Share Your App

Once deployed, share your URL with anyone! They can:
- Access it from any device (phone, tablet, computer)
- Use it without installing anything
- Learn Airtable scripting alongside you

---

## License

MIT - Feel free to modify and share!
