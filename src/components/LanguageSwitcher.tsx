import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  const buttonClasses = "transition-colors duration-200";

  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLanguage("fr")}
        className={`${buttonClasses} ${language === "fr" ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
      >
        FR
      </Button>
      <span className="text-muted-foreground">/</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setLanguage("en")}
        className={`${buttonClasses} ${language === "en" ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
      >
        EN
      </Button>
    </div>
  );
};
