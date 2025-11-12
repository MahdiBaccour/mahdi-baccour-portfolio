# Mahdi Baccour – Portfolio

## Project Goal
This single-page portfolio showcases Mahdi Baccour’s professional profile. It highlights experience, skills, projects, and contact information with bilingual support (French/English), light/dark themes, and animated section reveals to provide a polished, interactive user experience.

---

## Technology Stack
- **React 18 + TypeScript** – component-driven UI.
- **Vite** – fast development/build tooling.
- **Tailwind CSS + shadcn/ui** – design system, utility classes, reusable primitives.
- **Framer Motion** – animation.
- **Lucide Icons** – vector icon set.
- **React Router** – page routing (currently single main page with `NotFound` fallback).

---

## Application Flow
1. `src/main.tsx` bootstraps the app, wraps it with `ThemeProvider`, and renders `App`.
2. `src/App.tsx` supplies shared providers (`LanguageProvider`, shadcn toasters, React Query) and defines routes (`/` → `pages/Index`, `*` → `pages/NotFound`).
3. `pages/Index.tsx` composes the full landing page by stacking each section component inside the language context.

---

## Pages & Components

### `src/pages/Index.tsx`
- Wraps content in `LanguageProvider` to expose translations.
- Renders `Navigation`, `Hero`, `About`, `Experience`, `Skills`, `Projects`, `Contact`, and `Footer` in order.

### `src/pages/NotFound.tsx`
- Simple fallback with messaging and navigation back to home.

---

## UI Building Blocks

### Contexts
- **`LanguageContext.tsx`**
  - Provides `language`, `setLanguage`, and translation helper `t`.
  - Persists the language choice in `localStorage`.
- **`ThemeContext.tsx`**
  - Controls light/dark mode, syncs with system preference, and stores selection.

### Layout & Global Styles
- **`Navigation.tsx`** – fixed header with scroll-on functions, language switcher, and theme toggle.
- **`ThemeToggle.tsx`** – animated sun/moon button powered by Framer Motion.
- **`LanguageSwitcher.tsx`** – FR/EN toggle buttons tied to context.
- **`Hero.tsx`**
  - Intro copy, call-to-action buttons (CV download + contact scroll), animated statistic panel.
  - Uses motion blur backgrounds and gradient accent cards.
- **`About.tsx`**
  - Four animated cards: profile bio, education timeline, language proficiency, interests chips.
- **`Experience.tsx`**
  - Timeline layout with gradient company badges, role, company, date pill, and description.
- **`Skills.tsx`**
  - Three cards grouping languages, frameworks/tools, and expertise domains.
- **`Projects.tsx`**
  - Grid of project summaries: title, company, description, technologies list.
- **`Contact.tsx`**
  - Card grid with mail, phone, WhatsApp, GitHub, LinkedIn, plus CTA section.
- **`Footer.tsx`**
  - Copyright text and quick social links.

### Shared UI
- Components inside `src/components/ui/` are shadcn-ui abstractions (Button, Card, Dialog, etc.) used across sections.

### Styling
- `src/index.css` holds theme tokens, gradients, custom utilities (`glow-effect`, `section-container`, etc.).
- `tailwind.config.ts` sets dark mode, color palette sourced from CSS custom properties.

---

## Component Reference

| File | Purpose |
| ---- | ------- |
| `src/components/Hero.tsx` | Landing section animations, CTA buttons, background blobs. |
| `src/components/About.tsx` | Bio, education timeline, language list, interests chips. |
| `src/components/Experience.tsx` | Experience timeline with badges and motion effects. |
| `src/components/Skills.tsx` | Skill category cards rendered with motion wrappers. |
| `src/components/Projects.tsx` | Portfolio projects grid with tech tags. |
| `src/components/Contact.tsx` | Contact methods, CTA for scheduling a call (mailto). |
| `src/components/Footer.tsx` | Closing section, social icons, static text. |

---

## Running Locally
```bash
npm install
npm run dev
```
The app runs on `http://localhost:5173/` by default.

---

## Build & Deployment
- `npm run build` – generates production assets into `dist/`.
- `npm run preview` – locally preview the production build.
- Deploy the built `dist` folder to any static host (Netlify, Vercel, GitHub Pages, etc.).

---

## Localisation
- Translation keys are stored within `LanguageContext.tsx`.
- `t('key')` retrieves the correct string based on current language.
- To add strings, extend the `translations` object and use `t('new.key')` in components.

---

## Animations & Effects
- Each section uses Framer Motion to animate on mount and during view transitions.
- Global utility classes (`glow-effect`, `section-container`, `section-gradient`) provide chromatic accents, glassmorphism effects, and box shadows.

---

## Contact
For updates or collaboration inquiries, use any channel in the Contact section (email, phone, WhatsApp, GitHub, LinkedIn). The `Download CV` button opens the latest resume PDF located in `public/`.

---

By following the structure above, you can quickly understand, maintain, or extend any section of Mahdi Baccour’s portfolio.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
