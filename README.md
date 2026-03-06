# 🧰 Pocket Tools

> **Your everyday utilities, right in your browser.**  
> A lightweight, privacy-first Progressive Web App that runs 100% client-side — no servers, no ads, no tracking.

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/Lopai/ToolsHub/releases)
[![PWA](https://img.shields.io/badge/PWA-ready-green.svg)](#pwa--offline-support)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Last Update](https://img.shields.io/badge/updated-March%202026-orange.svg)](#changelog)

---

## 📸 Preview

| Home | Watermark | QR Code |
|------|-----------|---------|
| Cards grid with dark mode | Canvas watermark editor | Colorful QR generator |

---

## 🚀 Features

### 📱 QR Code Generator
- Enter any text or URL and generate a high-quality QR code instantly
- Custom foreground and background colors
- Adjustable size
- One-click **Download** as PNG

### 🖼️ Image Watermark Tool
- Drag & drop or click to upload any image
- Custom watermark text with 8 font options
- Adjustable opacity (5–100%)
- **9-position grid** — place text at any corner, edge, or center
- **Full Tiled** mode — diagonal watermark pattern across the entire image
- Social media size presets — Facebook (Post, Story, Cover, Square), Instagram (Square, Portrait, Story, Landscape), Twitter, LinkedIn, YouTube, Pinterest
- **Custom size** — enter any width × height in pixels
- Smart cover-crop: no stretching, always fills the frame
- Export as **PNG, JPG, or WebP**
- Live preview with 150ms debounce

### 🔑 Password Generator
- Configure length (4–64 characters) and character sets (uppercase, lowercase, numbers, symbols)
- **Entropy-based strength meter** with labeled bar
- Generate 1–10 passwords at once
- Cryptographically secure via `crypto.getRandomValues`
- Per-password Copy + Copy All buttons

### 🤖 Free AI Tools Guide
- Curated comparison of the best **free** AI video and image generators (March 2026)
- Tab-based layout: 🎬 Video / 🖼️ Image
- Ranked tool cards with daily-limit badges, key features, and direct links
- Side-by-side comparison tables
- Pro tips for maximizing free-tier usage

---

## ⚙️ Shared App Features

| Feature | Details |
|---------|---------|
| 🌙 Dark / Light Mode | Full CSS-variable theme system, preference saved in `localStorage` |
| ⚙️ Settings Panel | Slide-in panel on every page |
| 🔗 Share App | Native Web Share API (mobile) · falls back to clipboard copy |
| 📲 Install App | PWA install prompt, shown only when browser supports it |
| 🔔 Toast Notifications | Non-blocking success/error/info/warning toasts |
| 🛡️ Privacy Policy | All processing is local. Nothing leaves your device. |
| 📖 Documentation | Per-page how-to modal accessible from settings |
| 🔄 Update Check | Settings panel update check button |

---

## 🗂️ Project Structure

```
ToolsHub/
├── index.html          # Home — card grid
├── qrcode.html         # QR Code Generator
├── watermark.html      # Image Watermark Tool
├── password.html       # Password Generator
├── ai-tools.html       # Free AI Tools Guide
│
├── css/
│   └── style.css       # Full CSS variable theme system
│
├── js/
│   └── app.js          # Shared logic (theme, settings, toasts, share, install)
│
├── icons/
│   └── icon.svg        # PWA app icon
│
├── manifest.json       # PWA web manifest
├── sw.js               # Service worker (cache-first, offline support)
├── README.md
└── ROADMAP.md
```

---

## 🌐 PWA / Offline Support

Pocket Tools is a fully installable **Progressive Web App**:

- ✅ Works offline after first visit (cache-first service worker)
- ✅ Installable on Android, iOS, Windows, macOS, and Linux
- ✅ No app store required — install directly from the browser
- ✅ All assets (HTML, CSS, JS, icons) are precached in `sw.js`

**To install:** open the site in Chrome/Edge, then click the install icon in the address bar — or tap **📲 Install App** inside the Settings panel.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | Semantic HTML5 |
| Styling | CSS3, custom properties (no framework) |
| Scripting | Vanilla ES2020+ JavaScript |
| Image Processing | Canvas API |
| Password Crypto | `crypto.getRandomValues` (Web Crypto API) |
| QR Generation | [qrcode.js](https://github.com/davidshimjs/qrcodejs) |
| PWA | Service Worker + Web App Manifest |
| Share | Web Share API + Clipboard API fallback |

---

## 🚦 Getting Started

No build step, no dependencies to install.

```bash
git clone https://github.com/Lopai/ToolsHub.git
cd ToolsHub
```

Then open `index.html` in any modern browser — or serve with a local server for full PWA support:

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

Visit **http://localhost:8080**

---

## 🔒 Privacy

> **All processing happens entirely in your browser.**

- ❌ No server calls
- ❌ No analytics or tracking
- ❌ No cookies
- ✅ Only your theme preference is stored (`localStorage`)
- ✅ Fully functional offline

---

## 📄 License

[MIT](LICENSE) — free to use, modify, and distribute.

---

## 👤 Author

Made by **[Lopai](https://github.com/Lopai)** — contributions welcome via pull request.

---

*See [ROADMAP.md](ROADMAP.md) for planned features and upcoming releases.*
