# PRD - Wilson Pinto Dsouza Portfolio

## Original Problem Statement
Build a single-page professional portfolio/CV website for Wilson Pinto Dsouza, a FullStack .NET Developer & Application Security Engineer based in Barcelona, Spain. The site features a hero portrait, multilingual content (English, Spanish, Catalan), contact form with email delivery, and detailed work experience.

## Architecture
- **Frontend:** React (CRA/CRACO), Tailwind CSS, shadcn UI, Lucide icons
- **Backend:** FastAPI + Motor (MongoDB async driver)
- **Database:** MongoDB
- **Build:** CRACO with `@` alias for `/src`
- **Routing:** React Router with URL-based language detection (`/en`, `/es`, `/cat`)

## What's Been Implemented

### Core Features
- Dark-themed professional portfolio with emerald accents, Figtree/JetBrains Mono typography
- Hero section with portrait photo, name, title, location, summary, stats (10+ years, 25+ projects)
- Skills section with 8 categorized skill groups (Languages & Frameworks, Backend & APIs, Auth & Security, Databases, Cloud & DevOps, Testing & Performance, Tools & Methodologies, AI & Development)
- Experience section with 8 detailed work entries, expandable achievements, project descriptions, tech stack badges, duration calculation
- Certifications section (5 entries including education merged)
- Languages section with proficiency bars (Catalan, English, Hindi, Spanish, Konkani)
- Contact form (name + message) → POST /api/contact → email via Gmail SMTP to wilsonpinto1994@gmail.com
- Footer with email/LinkedIn/GitHub links

### Multilingual Support (EN/ES/CA)
- URL-based routing: `/en` (default), `/es` (Spanish), `/cat` (Catalan), `/` (English)
- Language switcher in header (desktop dropdown + mobile buttons)
- Translated: hero summary, nav items, section headings, experience details (project descriptions, achievement categories, achievement descriptions), dates/months, durations, location labels, skill category names, contact form labels
- Job role titles remain in English across all languages (per user requirement)
- Spanish content sourced from user-provided CV JSON file
- Catalan content translated from Spanish

### CV Data (December 2026 Update)
- Updated from user-uploaded JSON CV files (English + Spanish)
- 8 work experience entries with detailed project descriptions, categorized achievements
- Companies: Wolters Kluwer (FullStack + Security), AT InfoServeis, Freelancer/Nutrimat, SERUNION/INDRA, APPLUS AUTOMOTIVE, CaixaBank, Vueling Airlines
- Title: "FullStack .NET Developer & Application Security Engineer"
- Summary mentions .NET 10, Angular 21, AI-assisted engineering (GitHub Copilot, Claude Code)

### Social Links
- LinkedIn: https://www.linkedin.com/in/wilson-pinto-dsouza-7b238567/
- GitHub: https://github.com/wills1994

## Key Files
- `frontend/src/data/mock.js` - English portfolio data (source of truth)
- `frontend/src/data/translations.js` - EN/ES/CA translations including experience content
- `frontend/src/components/Portfolio.jsx` - Main sections (Skills, Experience, Certifications, Contact, Footer)
- `frontend/src/components/HeroSection.jsx` - Hero with photo and summary
- `frontend/src/components/Header.jsx` - Nav bar with language switcher
- `frontend/src/context/LanguageContext.js` - Language detection from URL
- `frontend/src/App.js` - Routes and layout
- `backend/server.py` - FastAPI with /api/contact endpoint

## Operational Notes
- Custom domain `wilsonpinto-developer.com` - needs verification in Emergent Deployment Panel → Domains
- Production URL: https://dotnet-dev-wilson.emergent.host
- Gmail SMTP credentials configured via secrets (never expose)
- Backend uses MONGO_URL and DB_NAME from backend/.env

## Testing Status (December 2026)
- All 14 frontend test features: PASSED (100%)
- English, Spanish, Catalan content verified
- Contact form submission working
- Language switching between routes verified
- Experience expansion with translated content verified

## Backlog
- P2: Custom domain SSL verification (operational - needs Emergent Deployment Panel domain linking)
- P2: SEO meta tags (og:title, og:description per language)
- P3: PDF download of CV
- P3: Dark/light theme toggle
