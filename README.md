# BannerAI — eStore Creative Automation
### Intel IMF & Microsoft MDF Banner Generator

A Next.js web app that generates display campaign banners in every required format, for every country, with full Intel and Microsoft compliance rules enforced automatically.

---

## 🚀 Deploy to Vercel in 5 Minutes

### Option A — Deploy from GitHub (Recommended)

1. **Create a free account** at [github.com](https://github.com) if you don't have one
2. **Create a new repository** called `bannerai`
3. **Upload all these files** to the repository (drag & drop in GitHub web UI)
4. Go to **[vercel.com](https://vercel.com)** → Sign up free with your GitHub account
5. Click **"Add New Project"** → Select your `bannerai` repo
6. Click **"Deploy"** — Vercel detects Next.js automatically
7. ✅ Your app is live at `https://bannerai-xxxxx.vercel.app`

### Option B — Deploy with Vercel CLI

```bash
# Install Node.js from nodejs.org first, then:
npm install -g vercel
cd bannerai-app
npm install
vercel
```
Follow the prompts — select "No" for all customisation questions. Done!

---

## 💻 Run Locally for Testing

```bash
# 1. Install Node.js from https://nodejs.org (choose LTS version)
# 2. Open Terminal / Command Prompt in this folder, then:

npm install
npm run dev

# Open http://localhost:3000 in your browser
```

---

## 📁 Project Structure

```
bannerai-app/
├── pages/
│   ├── index.js          ← Main app (all 5 steps)
│   └── _app.js           ← Next.js wrapper
├── lib/
│   ├── data.js           ← All real data from POC pack
│   └── generator.js      ← Canvas-based banner rendering engine
├── package.json          ← Dependencies
├── next.config.js        ← Next.js config
└── vercel.json           ← Vercel deployment config
```

---

## 🎯 How It Works

### Step 1 — Upload PSD / Creative
Upload your master creative file. In a browser environment this accepts any image format. 
The tool uses it as the background layer for all banner crops.

### Step 2 — Choose Crop Formats
Select your display provider:
- **Advanced Store**: 10 JPG sizes + 3 GIF
- **Criteo**: 9 JPG sizes + 3 GIF  
- **Microsoft**: 24 JPG sizes + 3 GIF

Pick which sizes to generate (or select all).

### Step 3 — Country Copy
Edit the localised claim text per country. Pre-filled with POC reference copy.
- **Intel**: 9 markets (DE, ES, FR-1, FR-2, IT-1, IT-2, NL, PL, UK)
- **Microsoft**: 7 markets (DE, ES, FR, IT, NL, PL, UK)

### Step 4 — Compliance Mode
Choose Intel or Microsoft. Rules applied automatically:

**Intel IMF/MDF:**
- Intel® Core™ i7 logo placed at correct size (60% whitespace rule)
- Acer/Intel proportion ratio enforced (from PROPORTIONS.xlsx)
- "Intel® Core™" must stay on one unbroken line

**Microsoft MDF:**
- Screensaver auto-replaced per banner aspect ratio (6 WIN26-C2 variants)
- Windows 11 logo placed (blue/white depending on background)
- Country WEP message block applied per locale

### Step 5 — Generate & Export
- Real JPG files are generated using HTML5 Canvas in the browser
- Download individually or as a single ZIP organised by country
- No server, no cloud processing — everything runs in the browser

---

## 🔧 Upgrading to Full PSD Processing

The current version generates banners using the uploaded image as background.
For true PSD layer parsing (reading Photoshop layers), the IT team can add:

```bash
npm install psd.js
```

Then in `lib/generator.js`, add a `parsePSD()` function using the `psd.js` library
to extract individual layers before compositing.

---

## 📞 Support

Built by AI Taskforce — eStore Team
For issues: check browser console (F12) for error messages.
