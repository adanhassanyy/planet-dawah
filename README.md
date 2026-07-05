# 🌍 Planet Dawah — Official Website

> **Spreading the Message of Islam** | 6M+ Listeners · 28K+ Podcast Followers

An immersive 3D website for Planet Dawah, designed with an **Earth horizon / ISS view** aesthetic — lush green living planet rising out of deep space, with animated stars, shooting stars, orbiting satellite, and glowing atmosphere.

---

## 🚀 Live on GitHub Pages

**URL:** `https://YOUR-USERNAME.github.io/planet-dawah`

---

## 📁 File Structure

```
planet-dawah/
├── index.html      ← Main HTML (structure & content)
├── style.css       ← All styling (Earth green theme)
├── script.js       ← Canvas animations + interactions
└── README.md       ← This file
```

---

## 🌐 How to Deploy on GitHub Pages

### Step 1 — Create a GitHub Repo
1. Go to [github.com](https://github.com) and sign in
2. Click **New Repository**
3. Name it `planet-dawah` (or any name you like)
4. Set visibility to **Public**
5. Click **Create repository**

### Step 2 — Upload Files
**Option A — Drag & Drop (easiest):**
1. Open your new repo on GitHub
2. Click **Add file → Upload files**
3. Drag all 4 files (`index.html`, `style.css`, `script.js`, `README.md`) into the box
4. Scroll down and click **Commit changes**

**Option B — Git CLI:**
```bash
git clone https://github.com/YOUR-USERNAME/planet-dawah.git
cd planet-dawah
# Copy your 4 files into this folder
git add .
git commit -m "Launch Planet Dawah website"
git push origin main
```

### Step 3 — Enable GitHub Pages
1. In your repo, go to **Settings**
2. Scroll down to **Pages** (left sidebar)
3. Under **Source**, select **Deploy from a branch**
4. Set branch to `main`, folder to `/ (root)`
5. Click **Save**
6. Wait ~60 seconds, then visit:  
   `https://YOUR-USERNAME.github.io/planet-dawah`

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌍 Earth Horizon | Full ISS-view Earth with atmosphere, ocean, clouds |
| ⭐ Moving Stars | 340 twinkling stars drifting through space |
| 🌠 Shooting Stars | Random shooting stars across the sky |
| 🛰️ Satellite | Orbiting ISS-like satellite with solar panels |
| 🌫️ Nebula | Colour wisps drifting through the cosmos |
| 🌱 Mini Earth | Rotating Earth in the About section |
| 📱 Responsive | Full mobile support with hamburger menu |
| 🖱️ Custom Cursor | Green glowing cursor (desktop) |
| 🔢 Count-up Stats | Animated 6M+ / 28K+ on scroll |
| ✨ Reveal Animations | Sections fade in on scroll |

---

## 🎨 Colour Palette

| Name | Hex | Use |
|---|---|---|
| Earth Green | `#2ecc71` | Primary accent |
| Deep Green | `#1a7a45` | Earth body |
| Gold | `#f5c842` | Logo, highlights |
| Space Black | `#010804` | Background |
| Atmosphere | `#80dc82` | Rim glow |

---

## 📲 Social Links (update in index.html)

- TikTok: [@planet_dawah](https://www.tiktok.com/@planet_dawah)
- Instagram: [@planet_dawah](https://www.instagram.com/planet_dawah)

---

## 🔧 Customisation Tips

**Change podcast links:** Edit the `.ep-card` sections in `index.html`

**Add real app store links:** Find `href="#"` inside `.app-btns` in `index.html` and replace with your App Store / Play Store URLs

**Change stats:** Find `data-count="28000"` and `data-count="6000000"` in `index.html`

**Colours:** Edit `:root` variables in `style.css`

---

*Built for Planet Dawah · @planet_dawah · بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ*
