# VKC Portfolio — Vijay Kumar Chaudhary

**MERN Stack Developer Portfolio | Lucknow, Uttar Pradesh**

A responsive developer portfolio built with React and Vite, showcasing projects, learning milestones, and experience. The public résumé and project links are intentional portfolio content; review them before publishing new personal details.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm ci

# 2. Start development server
npm run dev

# 3. Open browser
# http://localhost:5173
```

---

## 🏗️ Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/             # Route-level pages
├── styles/            # External CSS files only
│   ├── variables.css
│   ├── layout.css
│   ├── animations.css
│   ├── components.css
│   └── pages.css
├── data/              # Centralized data (projects, skills, timeline)
├── hooks/             # Custom React hooks
├── App.jsx
└── main.jsx
```

---

## 📄 Pages

| Route | Page |
|-------|------|
| `/` | Home (Hero, Stats, Journey) |
| `/about` | About (Story, Timeline, Traits) |
| `/skills` | Skills (Animated Progress Bars) |
| `/projects` | Projects (Filter + Cards) |
| `/projects/:id` | Project Detail |
| `/experience` | Internship Experience |
| `/resume` | Resume + Download |
| `/github` | GitHub Stats (Live API) |
| `/contact` | Contact Form |
| `/docs` | Technical Documentation |

---

## 🎨 Theme Colors

| Name | Hex |
|------|-----|
| Luxury Gold | `#D4AF37` |
| Deep Maroon | `#5B0F14` |
| Royal Orange | `#E67E22` |
| White | `#FFFFFF` |
| Matte Black | `#111111` |

---

## 🛠️ Tech Stack

- **React 18** — UI Framework
- **Vite 5** — Build Tool
- **React Router DOM v6** — Client-side Routing
- **Bootstrap 5** — Responsive Grid & Utilities
- **Axios** — GitHub API Fetching
- **Custom CSS** — Luxury Theme & Animations

---

## 📦 Build for Production

```bash
npm run build
# Output: /dist folder
```

---

## 🌐 Deploy

**Netlify:**
```bash
netlify deploy --prod --dir=dist
```

**Vercel:**
```bash
vercel --prod
```

---

## 📞 Contact

- **Phone:** +91 8429741136
- **Email:** vkc80905@gmail.com
- **GitHub:** [Vijay07012006](https://github.com/Vijay07012006)
- **LinkedIn:** [vijay-kumar-6b9827311](https://www.linkedin.com/in/vijay-kumar-6b9827311/)

---

*Crafted with dedication by Vijay Kumar Chaudhary*

## Repository hygiene

Use the locked dependencies with npm ci and build from source. The existing tracked dependency/build directories require a separate deployment-verified cleanup; the ignore rules prevent adding new local artifacts. See [secret prevention](docs/secret-prevention.md) for the opt-in local hook and CI scan.
