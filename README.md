# ECHO & REVERB — Landing Site

> The first native OpNet twin echoes on Bitcoin L1.

## 🚀 Deploy in 60 seconds

### Option 1 — Vercel CLI (fastest)
```bash
npm i -g vercel
cd echo-reverb-clean
vercel
```

### Option 2 — GitHub + Vercel (recommended for ongoing updates)
1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new) → Import your repo
3. No build step needed — pure static. Hit **Deploy**.

### Option 3 — Drag & Drop
Go to [vercel.com/new](https://vercel.com/new) and drag the `echo-reverb-clean` folder directly.

### Local dev
```bash
python3 -m http.server 3000
# or
npx serve .
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#000000` |
| Teal (Echo) | `#00f5ff` |
| Purple (Reverb) | `#9d00ff` |
| Font Display | Orbitron |
| Font Mono | Share Tech Mono |
| Font Body | Rajdhani |

---

## ✅ Customization Checklist

Before going live, update these in `index.html`:

- [ ] **Social links** — Twitter, Telegram, Discord, GitHub (search `#`)
- [ ] **Smart contract address** — in the Mint section
- [ ] **Mint prices** — `0.05 BTC`, `0.09 BTC`, `0.05 BTC` per card
- [ ] **Presale progress %** — width values on `.progress-fill` bars
- [ ] **Whitepaper link** — `href="#"` on the Whitepaper anchor
- [ ] **OG image** — `<meta property="og:image" content="...">` in `<head>`
- [ ] **Domain** — set in Vercel project settings

---

## 📁 File Structure

```
echo-reverb-clean/
├── index.html       ← Full single-page site
├── css/
│   └── style.css    ← All styles, animations, responsive
├── js/
│   └── main.js      ← Canvas waveforms, particles, interactions
├── vercel.json      ← Deploy config & cache headers
├── .gitignore
└── README.md
```

---

*The vibration never dies.* 🌊⚡
