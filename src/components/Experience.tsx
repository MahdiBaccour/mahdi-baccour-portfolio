import { motion } from "framer-motion";
import { Building2, Code, Server } from "lucide-react";

import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export const Experience = () => {
  const { t, language } = useLanguage();

  const experiences = [
    {
      company: 'MTD Group',
      date: '31/05/2025',
      role: t('experience.mtd.role'),
      description: t('experience.mtd.desc'),
      badge: 'MTD',
      gradient: 'from-sky-500 to-indigo-500',
      icon: Code,
    },
    {
      company: 'SIFAST',
      date: '11/01/2024',
      role: t('experience.sifast.role'),
      description: t('experience.sifast.desc'),
      badge: 'SFS',
      gradient: 'from-emerald-500 to-teal-500',
      icon: Server,
    },
    {
      company: 'BIAT',
      date: '09/01/2023 - 03/07/2023',
      role: t('experience.biat.role'),
      description: t('experience.biat.desc'),
      badge: 'BIAT',
      gradient: 'from-purple-500 to-fuchsia-500',
      icon: Building2,
    },
  ];

  return (
    <motion.section
      key={`experience-${language}`}
      id="experience"
      className="relative bg-secondary/20 py-20 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
      }}
    >
      <div className="container mx-auto">
        <motion.h2
          className="mb-12 text-center text-4xl font-bold"
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
        >
          {t("experience.title")}
        </motion.h2>

        <div className="relative mx-auto max-w-4xl px-6">
          <span className="absolute left-9 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-border/40 to-transparent" />

          <motion.div
            variants={{ visible: { transition: { staggerChildren: 0.18 } } }}
            className="space-y-8"
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                variants={{
                  hidden: { opacity: 0, x: -36 },
                  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 120, damping: 20 } },
                }}
              >
                <Card className="section-container relative border-border/60 bg-background/80 p-6 pl-20">
                  <span className="absolute left-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-border/60 bg-background/90 shadow-xl">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-semibold uppercase text-white ${exp.gradient}`}>
                      {exp.badge}
                    </span>
                  </span>

                  <div className="flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between md:text-left">
                    <div className="space-y-1">
                      <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                      <p className="text-muted-foreground">{exp.company}</p>
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {exp.date}
                    </span>
                  </div>

                  <motion.p
                    className="mt-4 text-muted-foreground"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {exp.description}
                  </motion.p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};
