# CYBORG — Cyberpunk Landing Page

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![IIT Bombay Techfest](https://img.shields.io/badge/IIT_Bombay-Techfest_Campus_Ambassador-8967FF?style=flat-square)

---

## Description

CYBORG is a futuristic single-page cyberpunk landing page built as a submission for the IIT Bombay Techfest Campus Ambassador task **"Cyborg-Themed Landing Page Development"**. The page explores the convergence of AI, neural interfaces, robotics, and human-machine integration through an immersive dark cyberpunk aesthetic. It is built entirely with HTML5, CSS3, and Vanilla JavaScript — no frameworks, no build tools, no external asset dependencies. The visual identity centres on neon cyan (`#43E8FF`) and electric violet (`#8967FF`) against a deep dark background, with Orbitron for display headings and Inter for body text, creating a typographic system that feels both technical and cinematic.

---

## Features

- **Sticky navigation bar** with active-section highlighting that updates as you scroll
- **Full-viewport hero section** featuring an inline SVG cyborg illustration, animated orbital rings, HUD overlay elements, and a CSS background grid
- **Vision section** with scroll-triggered animated statistics counters — 99% Neural Precision, 3× Human Potential, 24/7 Connected Intelligence — that count up when the section enters the viewport
- **Three technology system cards** (Neural Interface, Advanced Robotics, Cognitive AI) with hover cyan glow effects and staggered entrance animations
- **Future section** with a rotating orbital background element
- **Professional footer** with social links and a back-to-top button
- **Mobile-responsive hamburger navigation** with smooth open/close transitions
- **Scroll-reveal fade-in animations** powered by the IntersectionObserver API
- **Desktop pointer-glow cursor effect** that follows the mouse with a neon radial highlight
- **Smooth scrolling** on all anchor links throughout the page
- **Fully accessible** — ARIA labels, semantic HTML5 landmarks, WCAG AA contrast ratios
- **Respects `prefers-reduced-motion`** — all animations are disabled for users who opt out
- **Zero external asset dependencies** — every decoration is CSS or inline SVG
- **Works via `file://` protocol** — open `index.html` directly with no build step required

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure, semantic landmarks, inline SVG illustrations |
| **CSS3** | Layout (Flexbox + Grid), custom properties, keyframe animations, responsive design |
| **Vanilla JavaScript** | Scroll behaviour, IntersectionObserver, counter animation, hamburger menu, cursor glow |
| **Google Fonts** | Orbitron (display headings) + Inter (body text) |

---

## Folder Structure

```
cyborg-techfest-landing-page/
├── index.html      ← All page markup and inline SVGs
├── style.css       ← All styles (1000+ lines, 16 sections)
├── script.js       ← All behaviour (8 modules)
├── README.md       ← This file
└── .kiro/          ← Spec docs (requirements, design, tasks)
```

---

## How to Run Locally

### Option A — Simplest (no setup required)

Double-click `index.html`. It opens directly in your default browser via the `file://` protocol. Everything works out of the box.

### Option B — VS Code Live Server

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code
2. Right-click `index.html` in the Explorer panel
3. Select **Open with Live Server**
4. The page opens automatically at `http://127.0.0.1:5500`

### Option C — Python HTTP Server

```bash
# Navigate into the project folder
cd cyborg-techfest-landing-page

# Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## GitHub Pages Deployment

Follow these steps to publish the page at a public URL:

1. Create a new GitHub repository named `cyborg-techfest-landing-page` and set it to **Public**
2. Open a terminal in your local project folder
3. Run: `git init`
4. Run: `git add index.html style.css script.js README.md`
5. Run: `git commit -m "feat: initial CYBORG landing page"`
6. Run: `git branch -M main`
7. Run: `git remote add origin https://github.com/YOUR_USERNAME/cyborg-techfest-landing-page.git`
8. Run: `git push -u origin main`
9. On GitHub, go to **Settings → Pages → Source → Deploy from branch** → set Branch to `main` / `/ (root)` → click **Save**
10. Wait approximately 60 seconds — your site goes live at:

```
https://YOUR_USERNAME.github.io/cyborg-techfest-landing-page/
```

> Replace `YOUR_USERNAME` with your actual GitHub username in both the remote URL and the live link.

---

## Demo Recording Guide

Record a short screen capture video to submit alongside the GitHub link.

### Recording tools

| Tool | How to start |
|---|---|
| **Windows Xbox Game Bar** | Press `Win + G` → click the Record button, or use `Win + Alt + R` to start immediately |
| **Mac** | Press `Cmd + Shift + 5` → choose a screen recording area |
| **OBS Studio** *(recommended for best quality)* | Download from [obsproject.com](https://obsproject.com) → add a Display Capture source → click Start Recording → export as MP4 |
| **Loom** | Visit [loom.com](https://www.loom.com) → install the desktop app → click Record Screen |

### Recommended recording steps

1. Open the page — show the full hero section loading with its animations
2. Scroll slowly through each section in order: **hero → vision → systems → future → footer**
3. Hover over each technology card to demonstrate the cyan glow effect
4. Click each navigation link to show the smooth-scroll behaviour
5. Open DevTools → toggle the device toolbar → set viewport to **375 px** to show the mobile layout
6. Click the hamburger icon to open and close the mobile navigation menu
7. Scroll back to the vision section to show the animated counters incrementing

**Save the file as:** `CYBORG_TECHFEST_DEMO.mp4`

---

## Google Drive Upload & Sharing

1. Go to [drive.google.com](https://drive.google.com) and sign in
2. Click **+ New → File upload** → select `CYBORG_TECHFEST_DEMO.mp4`
3. Wait for the upload to complete
4. Right-click the uploaded file → **Share**
5. Under **General access**, change from **Restricted** to **Anyone with the link**
6. Set the role to **Viewer**
7. Click **Copy link** → paste this link into your submission form

---

## Colour Palette

| Swatch | Name | Hex | Usage |
|---|---|---|---|
| ![#43E8FF](https://via.placeholder.com/14/43E8FF/43E8FF.png) | Neon Cyan | `#43E8FF` | Primary accent, borders, glow effects, counter numbers |
| ![#8967FF](https://via.placeholder.com/14/8967FF/8967FF.png) | Electric Violet | `#8967FF` | Secondary accent, gradients, card highlights |
| ![#0A0A0F](https://via.placeholder.com/14/0A0A0F/0A0A0F.png) | Deep Black | `#0A0A0F` | Page background |
| ![#FFFFFF](https://via.placeholder.com/14/FFFFFF/FFFFFF.png) | White | `#FFFFFF` | Primary body text |
| ![#8892A4](https://via.placeholder.com/14/8892A4/8892A4.png) | Steel Grey | `#8892A4` | Secondary / muted text |

---

## Credits

Submitted for the **IIT Bombay Techfest Campus Ambassador Task — Cyborg-Themed Landing Page Development**.

Built from scratch with HTML5, CSS3, and Vanilla JavaScript. No frameworks, no libraries, no build tools.
