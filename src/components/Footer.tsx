import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

import { useLanguage } from "@/contexts/LanguageContext";

const socials = [
  {
    icon: Github,
    href: "https://github.com/MahdiBaccour",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/baccour-mahdi-16866b332/",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:baccourmahdi44@gmail.com",
    label: "Email",
  },
];

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <motion.footer
      className="border-t border-border/60 bg-background/80 py-10 px-4 backdrop-blur"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto flex flex-col items-center gap-6 text-center">
        <motion.div className="flex items-center gap-3" initial={{ y: 12 }} whileInView={{ y: 0 }}>
          <span className="text-lg font-semibold text-primary">Mahdi Baccour</span>
          <span className="text-sm text-muted-foreground">— {t("footer.rights")}</span>
        </motion.div>

        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/70 text-muted-foreground transition-colors hover:text-primary"
              aria-label={social.label}
            >
              <social.icon className="h-5 w-5" />
            </motion.a>
          ))}
        </div>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} • {t("footer.rights")}
        </p>
      </div>
    </motion.footer>
  );
};
