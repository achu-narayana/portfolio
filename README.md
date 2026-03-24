# Archana Narayana — Portfolio

A minimalist, production-ready personal portfolio built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **next-themes**.

## ✨ Features

- **Dark / Light mode** toggle (defaults to dark) via `next-themes`
- **Framer Motion** entrance animations — fade-up on scroll for every section
- **Fully responsive** — mobile-first, collapses gracefully to small screens
- **Soft Dark** color palette with warm parchment accent (`#e8d5b7`)
- **Syne + DM Sans + DM Mono** — distinctive, editorial-feeling type stack
- Modular components: `Navbar`, `Hero`, `About`, `TechStack`, `Projects`, `Experience`, `Contact`
- Ambient background blobs + subtle grid texture in Hero

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Tailwind + Google Fonts + CSS utilities
│   ├── layout.tsx        # Root layout with ThemeProvider
│   └── page.tsx          # Assembles all section components
├── components/
│   ├── ThemeProvider.tsx # next-themes wrapper
│   ├── Navbar.tsx        # Sticky nav with dark/light toggle + mobile menu
│   ├── Hero.tsx          # Full-screen intro with animated entrance
│   ├── About.tsx         # Summary + stats + info cards
│   ├── TechStack.tsx     # Categorized tech grid
│   ├── Projects.tsx      # Featured project cards (GitHub + Live Demo links)
│   ├── Experience.tsx    # Vertical timeline of roles/education
│   ├── Contact.tsx       # Social links + resume download + footer
│   ├── Section.tsx       # Reusable scroll-triggered fade-in wrapper
│   └── SectionLabel.tsx  # Eyebrow label with decorative line
├── public/
│   └── resume.pdf        # ← DROP YOUR RESUME HERE
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── tsconfig.json
```

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Add your resume

Place your resume PDF at:

```
public/resume.pdf
```

### 3. Personalise the data

Update the following files with your real links and info:

| File | What to update |
|------|---------------|
| `components/Hero.tsx` | Name, role, value proposition |
| `components/About.tsx` | Bio paragraphs, stats, location |
| `components/TechStack.tsx` | Add/remove tech items per category |
| `components/Projects.tsx` | Project titles, descriptions, GitHub/demo URLs |
| `components/Experience.tsx` | Roles, companies, dates, achievements |
| `components/Contact.tsx` | Email address, LinkedIn URL |
| `app/layout.tsx` | Page `<title>` and meta description |

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Deploy to Vercel

```bash
# Push to GitHub, then:
npx vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) — it auto-detects Next.js.

## 🎨 Customisation

### Color palette (`tailwind.config.js`)

```js
accent: {
  DEFAULT: '#e8d5b7',   // warm parchment highlight — change this for a different vibe
  dim:     '#c9b89a',
  glow:    '#f5edd8',
},
```

Swap the accent to `#7c9ef5` for a soft blue, or `#a8d8a8` for sage green.

### Fonts (`app/globals.css`)

Currently: `Syne` (display) + `DM Sans` (body) + `DM Mono` (mono).

Change the Google Fonts import URL and the CSS variables `--font-syne`, `--font-dm-sans`, `--font-dm-mono` to switch fonts.

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next` 14 | Framework (App Router) |
| `react` 18 | UI |
| `next-themes` | Dark/Light mode |
| `framer-motion` | Animations |
| `lucide-react` | Icons |
| `tailwindcss` | Styling |

## 🔧 TypeScript

Strict TypeScript is enabled. All components are fully typed.

---

Built with ❤️ by Archana Narayana · Hyderabad, IN
