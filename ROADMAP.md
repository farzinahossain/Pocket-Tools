# 🗺️ Pocket Tools — Roadmap

> Planned features, improvements, and ideas for future releases.  
> Last updated: **March 2026** (v1.0.0)

---

## ✅ v1.0.0 — Shipped (March 2026)

- [x] QR Code Generator with color picker and download
- [x] Image Watermark Tool — 9-position grid, full tiled mode, drag & drop, live preview
- [x] Social media size presets (Facebook, Instagram, Twitter, LinkedIn, YouTube, Pinterest)
- [x] Custom image size input (any W × H)
- [x] Export as PNG / JPG / WebP
- [x] Password Generator with crypto.getRandomValues and strength meter
- [x] Free AI Tools Guide — video & image generation comparison
- [x] Dark / Light theme with CSS variable system
- [x] Settings panel on all pages
- [x] Toast notification system
- [x] PWA (installable, offline-ready, service worker)
- [x] Share App (Web Share API + clipboard fallback)
- [x] Install App prompt (PWA beforeinstallprompt)
- [x] Privacy policy & documentation modals

---

## 🔜 v1.1.0 — Near-Term (Q2 2026)

### 🖼️ Watermark Improvements
- [ ] Image watermark (logo/PNG overlay) in addition to text
- [ ] Adjustable watermark rotation angle (slider, 0°–360°)
- [ ] Multiple watermark texts with different positions simultaneously
- [ ] Border / shadow effect on watermark text
- [ ] Batch watermark — process multiple images at once (ZIP download)
- [ ] Undo / redo support

### 📱 QR Code Improvements
- [ ] QR code inside a logo/frame template
- [ ] SVG export option
- [ ] Error correction level selector (L / M / Q / H)
- [ ] Scan QR code from uploaded image (ZXing/BarcodeDetector API)

### 🔑 Password Improvements
- [ ] Passphrase generator (word-based, e.g. "correct-horse-battery-staple")
- [ ] Password strength breakdown tooltip
- [ ] Export passwords as plain text file

---

## 🗓️ v1.2.0 — Mid-Term (Q3 2026)

### 🆕 New Tools
- [ ] **Image Converter** — convert between JPG, PNG, WebP, AVIF; resize; compress with quality slider
- [ ] **Color Picker / Palette Generator** — pick from screen (EyeDropper API) or generate harmonious palettes from a base color
- [ ] **Text Case Converter** — UPPER, lower, Title, camelCase, snake_case, kebab-case
- [ ] **Unit Converter** — length, weight, temperature, area, data size
- [ ] **Base64 Encoder / Decoder** — encode text or files; decode back
- [ ] **Hash Generator** — MD5, SHA-1, SHA-256, SHA-512 (Web Crypto API)

### ⚡ Performance & UX
- [ ] Skeleton loading screens while heavy libraries initialize
- [ ] Keyboard shortcut reference page
- [ ] Responsive polish for all pages on tablet & large desktop

---

## 🗓️ v1.3.0 — Long-Term (Q4 2026)

### 🆕 New Tools
- [ ] **JSON Formatter / Validator** — prettify, minify, validate JSON; tree view
- [ ] **Markdown Editor** — live split-pane preview, export to HTML
- [ ] **Regex Tester** — live match highlighting, flag toggles, explanation mode
- [ ] **Diff Viewer** — paste two text blocks and see line-by-line differences
- [ ] **Pomodoro / Focus Timer** — configurable work/break intervals, notification support

### 🌍 Internationalization
- [ ] i18n system — initially support English, Spanish, French, Arabic
- [ ] RTL layout support

### ♿ Accessibility
- [ ] Full keyboard navigation for all interactive controls
- [ ] ARIA labels and roles audit
- [ ] High-contrast theme option alongside dark/light

---

## 💡 Ideas Backlog (No ETA)

- [ ] Shareable settings / tool state via URL hash params
- [ ] Optional cloud sync via a user-owned endpoint (bring your own storage)
- [ ] Animated SVG icon set for tool cards
- [ ] Tool usage stats stored locally (how many QR codes generated, passwords created, etc.)
- [ ] Plugin / extension system for third-party tools
- [ ] Mobile app via Capacitor or PWABuilder packaging for Play Store / App Store

---

## 🐛 Known Issues / Tech Debt

- [ ] `sw.js` cache name should be bumped on every deployment (currently manual)
- [ ] QR code download on iOS Safari requires a tap-hold gesture (Web API limitation)
- [ ] Password page: generated list is cleared on theme change (minor UX issue)
- [ ] `ai-tools.html` links open in new tab but lack `rel="noopener noreferrer"` on all instances (security hygiene)

---

## 🤝 Contributing

Feature requests and bug reports are welcome via [GitHub Issues](https://github.com/Lopai/ToolsHub/issues).  
Pull requests are welcome — please open an issue first to discuss major changes.

---

*See [README.md](README.md) for setup instructions and current feature documentation.*
