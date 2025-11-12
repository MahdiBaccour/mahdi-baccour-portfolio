# Code Explanation (Beginner Friendly)

This document explains the portfolio project from top to bottom in **plain language**.  
Even if you have never written code before, you can follow along and understand what each part does.

---

## 1. How the website starts

### `src/main.tsx` — “Turn the lights on”
- The browser loads this file first.
- It looks for the empty `<div id="root">` inside `public/index.html`.
- It tells React to draw our whole website inside that div.
- The `<ThemeProvider>` wraps everything so the site knows whether to use light or dark colors.

### `src/App.tsx` — “Set up the stage”
- This component surrounds the entire app with helpful tools:
  - `QueryClientProvider`, `TooltipProvider`, `Toaster`, `Sonner` – ready for future features like data fetching or pop-up messages.
  - `BrowserRouter` – allows the site to have different URLs (home page, not found page).
- It defines two routes:
  - `/` shows the actual portfolio (`Index` page).
  - Anything else shows a friendly “page not found”.

---

## 2. The pages visitors see

### `src/pages/Index.tsx` — “The main page”
- Wraps the content in `LanguageProvider` so every sentence can be shown in French or English.
- Renders the sections in the same order you scroll:
  1. Navigation bar
  2. Hero (intro)
  3. About section
  4. Experience timeline
  5. Skills
  6. Projects
  7. Contact section
  8. Footer
- Each step is its own component (a reusable building block).

### `src/pages/NotFound.tsx` — “Oops, wrong door”
- Shows a message when a visitor types an incorrect link.
- Includes a button to return to the home page.

---

## 3. Shared brains (Context Providers)

### `src/contexts/LanguageContext.tsx`
- Stores all text in both French and English.
- Gives every component access to:
  - `language` – current choice (`fr` or `en`).
  - `setLanguage(newLang)` – change the language.
  - `t(key)` – translate a phrase by its key (for example `t("hero.title")`).
- Remembers the language in `localStorage`, so reloading the page keeps your choice.

### `src/contexts/ThemeContext.tsx`
- Remembers whether the visitor prefers dark mode or light mode.
- Checks the computer’s system preference the first time the site loads.
- Stores the choice in `localStorage` so it stays the same next time.
- Adds or removes the `dark` class on the `<html>` tag so Tailwind swaps the colors automatically.

---

## 4. Layout pieces that appear everywhere

### `src/components/Navigation.tsx`
- Top bar with Mahdi’s name, menu buttons, language switcher, and theme toggle.
- Watches how far you scroll and adds a subtle shadow + blur when you move down.
- Navigation buttons scroll smoothly to the correct section (`about`, `skills`, etc.).

### `src/components/ThemeToggle.tsx`
- Round button that flips between sun and moon icons (light/dark).
- Uses Framer Motion animation to spin icons gracefully.
- Calls `toggleTheme()` from the theme context.

### `src/components/LanguageSwitcher.tsx`
- Displays `FR / EN`.
- Highlights which language is active.
- Calls `setLanguage("fr")` or `setLanguage("en")` when clicked.

---

## 5. Section components (the content you read)

### `src/components/Hero.tsx`
- Big intro section with Mahdi’s name, job title, and two buttons:
  - Download CV – opens the PDF hosted in `public/`.
  - Contact me – scrolls down to the contact section.
- Decorative glowing circles animate in the background, using Framer Motion.
- Text content comes from the translation function `t(...)`.

### `src/components/About.tsx`
- Explains who Mahdi is, education path, spoken languages, and interests.
- Data is stored in arrays, then displayed as cards.
- Cards animate into view when they become visible on screen.

### `src/components/Experience.tsx`
- Shows three professional experiences in a vertical timeline.
- Each entry has:
  - Gradient badge with company initials (serves as a simple logo).
  - Role, company, and date range.
  - Short description of the work.
- Layout is responsive: centered on mobile, timeline style on desktop.

### `src/components/Skills.tsx`
- Breaks skills into three groups:
  - Programming languages.
  - Frameworks and tools.
  - Areas of expertise.
- Each skill is a small badge that lifts up slightly when hovered.

### `src/components/Projects.tsx`
- Highlights three key projects with description and technology tags.
- Shows the company and the tools used for each project.
- Works for both languages using the translation helper.

### `src/components/Contact.tsx`
- Lists different ways to reach Mahdi (email, phone, WhatsApp, GitHub, LinkedIn).
- Each contact method is a card with an icon, a label, and the actual link/number.
- Bottom call-to-action encourages scheduling a call (opens the email client).

### `src/components/Footer.tsx`
- Final section with copyright text and quick social buttons.
- Fades in gently as you scroll.

---

## 6. Behind-the-scenes support files

### `src/index.css`
- Defines the visual theme (colors for both light and dark mode).
- Provides reusable utility classes (`glow-effect`, `section-container`, etc.).
- Sets smooth scrolling so navigation is pleasant.

### `tailwind.config.ts`
- Tailwind CSS configuration.
- Lists the files Tailwind should scan for class names.
- Connects Tailwind with the CSS variables set in `index.css`.
- Adds the `tailwindcss-animate` plugin for built-in animation helpers.

### `vite.config.ts`
- Configuration for the Vite build tool.
- Registers the React plugin and a helper plugin (`lovable-tagger`) used during development.
- Creates the alias `@` to make imports shorter (`@/components/...`).

### `package.json`
- Describes the project to Node.js.
- Lists all libraries used (React, framer-motion, shadcn components, etc.).
- Scripts to run in the terminal:
  - `npm run dev` – start development server.
  - `npm run build` – produce optimized files for deployment.
  - `npm run preview` – preview the production build locally.
  - `npm run lint` – run code quality checks.

### `public/` folder
- Contains static assets:
  - `index.html` – base document that React fills.
  - `Cv Mahdi Baccour 2025 imp.pdf` – resume file downloaded from the hero section.
  - `manifest.json` and `robots.txt` – metadata for browsers and search engines.

---

## 7. Reusable UI parts (`src/components/ui/…`)
- Auto-generated by the shadcn/ui library.
- Include `Button`, `Card`, `Dialog`, `Select`, and more.
- Provide consistent styling, so the design looks cohesive.

---

## 8. Helper logic (Hooks & Utils)

### `src/hooks/use-mobile.tsx`
- Returns `true` if the screen width is small (mobile). Otherwise returns `false`.
- Lets components adjust layout or behaviour for mobile users if needed.

### `src/hooks/use-toast.ts`
- Simplifies showing toast notifications with a consistent style everywhere.

### `src/lib/utils.ts`
- Contains `cn()` (short for “class name”).  
  This function helps combine CSS class strings safely without duplicates.

---

## 9. What happens when someone visits the site?
1. Browser loads `public/index.html`, which runs `src/main.tsx`.
2. `main.tsx` renders `<App />` inside `<ThemeProvider>`.
3. `App` sets up providers and the router, then shows `Index`.
4. `Index` wraps the page in `LanguageProvider` and displays each section component.
5. Components call `t("key")` to show text in the selected language.
6. Navigation buttons scroll to their sections, contact buttons open links, theme toggle switches colors, and the language switcher updates all text instantly.

---

## 10. Extending or modifying the site
- To add a new section, create a component and add it to `pages/Index.tsx`.
- Add translation keys in `LanguageContext.tsx` so both languages stay in sync.
- Update arrays in `Skills`, `Experience`, or `Projects` to list more items.
- Adjust colors or effects by editing CSS variables in `index.css`.

---

## 11. Tiny glossary (jargon decoded)
- **Component:** a small block of the interface (like a LEGO piece) that you can reuse.
- **Context:** shared data (like language choice) that many components can access.
- **Hook:** reusable logic in React, usually starting with `use`.
- **Provider:** a component that wraps others to give them context data.
- **Props:** information you give to a component (similar to passing arguments to a function).
- **State:** data that can change while the app is running (e.g., current theme).

---

With this guide, you now know what every file does, how the pieces fit together, and how to continue improving Mahdi Baccour’s portfolio—even without prior programming experience. Enjoy exploring!

