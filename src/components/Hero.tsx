import { motion } from "framer-motion";
import { Download, Mail, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export const Hero = () => {
  const { t, language } = useLanguage();

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    
  ];

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          className="absolute left-[10%] top-[15%] h-56 w-56 rounded-full bg-primary/20 blur-3xl"
          animate={{ y: [0, -12, 0], opacity: [0.4, 0.5, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[12%] top-[25%] h-72 w-72 rounded-full bg-accent/15 blur-3xl"
          animate={{ y: [0, 16, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </motion.div>

      <div className="container relative mx-auto max-w-5xl">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.12 },
            },
          }}
          className="section-container section-gradient relative flex flex-col items-center gap-10 px-6 py-12 text-center md:px-16 md:py-16"
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
            className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/80 px-4 py-2 text-sm text-muted-foreground backdrop-blur"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            {t("hero.greeting")}
          </motion.span>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="bg-gradient-to-r from-primary via-foreground to-primary/80 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl"
          >
            Mahdi Baccour
          </motion.h1>

          <motion.h2
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="max-w-3xl text-lg text-muted-foreground md:text-2xl"
          >
            {t("hero.title")}
          </motion.h2>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="max-w-2xl text-base text-muted-foreground md:text-lg"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground glow-effect"
              onClick={() => window.open("/Cv Mahdi Baccour 2025 imp.pdf", "_blank", "noopener,noreferrer")}
            >
              <Download className="mr-2 h-5 w-5" />
              {t("hero.download")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/40 bg-background/70 text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={scrollToContact}
            >
              <Mail className="mr-2 h-5 w-5" />
              {t("hero.contact")}
            </Button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};
