import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export const Contact = () => {
  const { t, language } = useLanguage();

  const contactInfo = [
    {
      icon: Mail,
      label: t("contact.email"),
      value: "baccourmahdi44@gmail.com",
      link: "mailto:baccourmahdi44@gmail.com",
    },
    {
      icon: Phone,
      label: t("contact.phone"),
      value: "+216 26 361 063",
      link: "tel:+21626361063",
    },
    {
      icon: MessageCircle,
      label: t("contact.whatsapp"),
      value: "+216 26 361 063",
      link: "https://wa.me/21626361063",
    },
    {
      icon: Github,
      label: t("contact.github"),
      value: "MahdiBaccour",
      link: "https://github.com/MahdiBaccour",
    },
    {
      icon: Linkedin,
      label: t("contact.linkedin"),
      value: "Mahdi Baccour",
      link: "https://www.linkedin.com/in/baccour-mahdi-16866b332/",
    },
  ];

  return (
    <motion.section
      key={`contact-${language}`}
      id="contact"
      className="relative py-20 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
    >
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          className="mb-4 text-center text-4xl font-bold"
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
        >
          {t("contact.title")}
        </motion.h2>
        <motion.p
          className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground"
          variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
        >
          {t("contact.subtitle")}
        </motion.p>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {contactInfo.map((contact) => (
            <motion.div
              key={contact.label}
              variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <Card className="section-container border-border/60 bg-background/80 p-6">
                <a
                  href={contact.link}
                  target={
                    contact.icon === Github || contact.icon === Linkedin || contact.icon === MessageCircle
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    contact.icon === Github || contact.icon === Linkedin || contact.icon === MessageCircle
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex flex-col items-center text-center"
                >
                  <div className="mb-4 rounded-full border border-primary/40 bg-primary/10 p-4 transition-all duration-300 group-hover:bg-primary/20">
                    <contact.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{contact.label}</h3>
                  <p className="text-sm text-muted-foreground transition-colors duration-200 group-hover:text-primary">
                    {contact.value}
                  </p>
                </a>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 rounded-2xl border border-border/60 bg-background/70 p-8 text-center backdrop-blur-lg"
          variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
        >
          <h3 className="mb-4 text-2xl font-semibold text-foreground">
            {language === "fr" ? "Prêt à collaborer ?" : "Ready to collaborate?"}
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-muted-foreground">
            {language === "fr"
              ? "Discutons de vos idées et construisons ensemble une expérience numérique impactante."
              : "Let's talk about your ideas and craft an impactful digital experience together."}
          </p>
          <Button
            size="lg"
            className="glow-effect border border-primary/30 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => window.open("mailto:baccourmahdi44@gmail.com", "_blank", "noopener,noreferrer")}
          >
            {language === "fr" ? "Planifier un appel" : "Schedule a call"}
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};
