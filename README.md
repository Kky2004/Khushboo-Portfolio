# Khushboo Kumari · Portfolio

Personal portfolio of **Khushboo Kumari**, Full-Stack & AI Engineer and final-year B.Tech (Electronics & Computer Engineering) student at MIT ADT University, Pune (CGPA 9.33).

It showcases full-stack projects (MERN, FastAPI) and applied-AI work (RAG, LangGraph agents, LLMs), plus skills, achievements and a working contact form.

**Live site:** https://khushboo-portfolio-9a10.onrender.com/

## Tech stack

- **React 19** + **Vite 6**
- **Tailwind CSS 3** with a token-based design system (CSS variables in `src/index.css`)
- **Framer Motion** for scroll-reveal and micro-interactions (respects `prefers-reduced-motion`)
- **react-icons** for brand and UI icons
- **EmailJS** (`@emailjs/browser`) for the contact form
- Self-hosted **Space Grotesk** (headings) and **Inter** (body) via Fontsource

## Features

- Dark navy theme by default with a light/dark toggle saved in `localStorage` (no flash on load); one violet accent
- Sticky, blurred navbar with active-section highlighting and an animated mobile menu
- Hero with a typing effect, résumé download and social links
- Data-driven projects with category filters, featured cards, lazy-loaded media and one reusable, accessible video modal
- Skills grouped by category, achievements timeline
- Contact form with validation, loading state and toast notifications
- SEO: meta description, canonical URL, Open Graph and Twitter cards with a preview image
- Responsive from 375px upwards, keyboard accessible (skip link, focus rings, ARIA labels)

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint      # ESLint
```

## Editing content

All content lives in `src/data/`, so you rarely need to touch the components:

| File | What it controls |
| --- | --- |
| `profile.js` | Name, role, tagline, education, email, GitHub/LinkedIn links, résumé path, EmailJS IDs, nav links |
| `projects.js` | Projects: category, featured flag, bullets, tech, live/GitHub/video links (leave a link `""` to hide its button) |
| `skills.js` | Skill groups and their icons |
| `experience.js` | Achievements / experience timeline |

Static assets are in `public/`: `kk.jpg` (profile photo), `Khushboo_Kumari_Resume.pdf`, `og-image.jpg` (1200×630 social preview), `favicon.svg`, `apple-touch-icon.png`.

## Environment variables

Copy `.env.example` to `.env` (or set these in your hosting dashboard):

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Absolute URL of the deployed site, used for canonical and Open Graph URLs (e.g. `https://khushboo.dev`) |
| `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` | Optional overrides for the EmailJS IDs in `profile.js` |

The EmailJS template should accept `from_name`, `from_email`, `subject` and `message`.

## Project structure

```
src/
├── Components/        # Page sections (Navbar, Hero, Stats, About, Skills, Projects, Experience, Contact, Footer)
│   └── ui/            # Shared building blocks (Section, Reveal, VideoModal, Toast)
├── data/              # Content (profile, projects, skills, experience, socials)
├── hooks/             # useTheme, useActiveSection, useTypewriter
├── App.jsx
├── index.css          # Design tokens + component classes
└── main.jsx
```

## Links

- GitHub: [Kky2004](https://github.com/Kky2004)
- LinkedIn: [Khushboo Kumari Yadav](https://www.linkedin.com/in/khushboo-kumari-yadav-28333a2a2/)
