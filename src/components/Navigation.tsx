import { useEffect, useState } from "react";

import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export const Navigation = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "border-b border-border/60 bg-background/85 shadow-xl backdrop-blur-lg" : "bg-background/60 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <h2 className="relative text-xl font-bold text-primary before:absolute before:-inset-1.5 before:-z-10 before:rounded-full before:bg-primary/10 before:blur-md">
          Mahdi Baccour
        </h2>

        <div className="hidden items-center gap-6 md:flex">
          <button
            onClick={() => scrollToSection("about")}
            className="text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:drop-shadow-md"
          >
            {t("nav.about")}
          </button>
          <button
            onClick={() => scrollToSection("experience")}
            className="text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:drop-shadow-md"
          >
            {t("nav.experience")}
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:drop-shadow-md"
          >
            {t("nav.skills")}
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:drop-shadow-md"
          >
            {t("nav.projects")}
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:drop-shadow-md"
          >
            {t("nav.contact")}
          </button>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};
