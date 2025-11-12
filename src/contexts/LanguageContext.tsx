import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type Language = "fr" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

type TranslationDictionary = Record<string, string>;
type Translations = Record<Language, TranslationDictionary>;

const STORAGE_KEY = "portfolio-language";

const translations: Translations = {
  fr: {
    // Navigation
    "nav.about": "À propos",
    "nav.experience": "Expériences",
    "nav.skills": "Compétences",
    "nav.projects": "Projets",
    "nav.contact": "Contact",

    // Hero
    "hero.greeting": "Bonjour, je suis",
    "hero.title": "Technicien Supérieur en Développement des Systèmes d'Information",
    "hero.description":
      "Étudiant en cycle ingénieur, passionné par le développement web, l'intelligence artificielle, le machine learning et la cybersécurité.",
    "hero.download": "Télécharger le CV",
    "hero.contact": "Me contacter",

    // About
    "about.title": "À propos",
    "about.profile": "Profil",
    "about.bio":
      "Étudiant sérieux, motivé et organisé, je suis passionné par les nouvelles technologies et l'innovation. Mon parcours m'a permis de développer une expertise en développement web, intelligence artificielle et cybersécurité.",
    "about.education": "Formation",
    "about.languages": "Langues",
    "about.interests": "Centres d'intérêt",

    // Experience
    "experience.title": "Expériences professionnelles",
    "experience.biat.role": "Maintenance Informatique",
    "experience.biat.desc": "Maintenance et support technique des systèmes informatiques",
    "experience.sifast.role": "Développeur Web",
    "experience.sifast.desc": "Développement d'une application web avec Docker et PrestaShop",
    "experience.mtd.role": "Développeur Full Stack",
    "experience.mtd.desc":
      "Développement d'une application web assistée par IA pour la gestion des transactions commerciales",

    // Skills
    "skills.title": "Compétences techniques",
    "skills.languages": "Langages",
    "skills.frameworks": "Frameworks & Outils",
    "skills.domains": "Domaines d'expertise",

    // Projects
    "projects.title": "Projets",
    "projects.view": "Voir le projet",

    // Contact
    "contact.title": "Me contacter",
    "contact.subtitle": "N'hésitez pas à me contacter pour toute opportunité ou collaboration",
    "contact.email": "Email",
    "contact.phone": "Téléphone",
    "contact.github": "GitHub",
    "contact.whatsapp": "WhatsApp",
    "contact.linkedin": "LinkedIn",

    // Footer
    "footer.rights": "Tous droits réservés",
  },
  en: {
    // Navigation
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    // Hero
    "hero.greeting": "Hello, I'm",
    "hero.title": "Senior Technician in Information Systems Development",
    "hero.description":
      "Engineering student passionate about web development, artificial intelligence, machine learning, and cybersecurity.",
    "hero.download": "Download CV",
    "hero.contact": "Contact Me",

    // About
    "about.title": "About Me",
    "about.profile": "Profile",
    "about.bio":
      "Serious, motivated, and organized student, I am passionate about new technologies and innovation. My background has allowed me to develop expertise in web development, artificial intelligence, and cybersecurity.",
    "about.education": "Education",
    "about.languages": "Languages",
    "about.interests": "Interests",

    // Experience
    "experience.title": "Professional Experience",
    "experience.biat.role": "IT Maintenance",
    "experience.biat.desc": "Maintenance and technical support for computer systems",
    "experience.sifast.role": "Web Developer",
    "experience.sifast.desc": "Development of a web application with Docker and PrestaShop",
    "experience.mtd.role": "Full Stack Developer",
    "experience.mtd.desc":
      "Development of an AI-assisted web application for commercial transaction management",

    // Skills
    "skills.title": "Technical Skills",
    "skills.languages": "Languages",
    "skills.frameworks": "Frameworks & Tools",
    "skills.domains": "Areas of Expertise",

    // Projects
    "projects.title": "Projects",
    "projects.view": "View Project",

    // Contact
    "contact.title": "Get In Touch",
    "contact.subtitle": "Feel free to contact me for any opportunity or collaboration",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.github": "GitHub",
    "contact.whatsapp": "WhatsApp",
    "contact.linkedin": "LinkedIn",

    // Footer
    "footer.rights": "All rights reserved",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const getInitialLanguage = (): Language => {
  if (typeof window === "undefined") {
    return "fr";
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "en" || stored === "fr" ? stored : "fr";
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, language);
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = useMemo(
    () => (key: string): string => translations[language]?.[key] ?? key,
    [language],
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
    }),
    [language, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
