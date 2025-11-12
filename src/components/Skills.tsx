import { motion } from "framer-motion";
import { Code, Cpu, Wrench } from "lucide-react";

import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export const Skills = () => {
  const { t, language } = useLanguage();

  const skillCategories = [
    {
      title: t('skills.languages'),
      icon: Code,
      skills: ['JavaScript', 'PHP', 'Python', 'Java', 'SQL'],
    },
    {
      title: t('skills.frameworks'),
      icon: Wrench,
      skills: ['React', 'Next.js', 'Node.js', 'Express', 'Flutter', 'JEE', 'Docker', 'PostgreSQL', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      title: t('skills.domains'),
      icon: Cpu,
      skills: language === 'fr' 
        ? ['Développement Web', 'Intelligence Artificielle', 'Machine Learning', 'Cybersécurité']
        : ['Web Development', 'Artificial Intelligence', 'Machine Learning', 'Cybersecurity'],
    },
  ];

  return (
    <motion.section
      key={`skills-${language}`}
      id="skills"
      className="relative py-20 px-4"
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
          {t("skills.title")}
        </motion.h2>

        <motion.div
          className="grid gap-8 md:grid-cols-3"
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 20 } },
              }}
            >
              <Card className="section-container section-gradient h-full border-border/60 bg-background/70 p-6">
                <div className="mb-6 flex items-center gap-3">
                  <category.icon className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      className="rounded-md border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary"
                      whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(var(--glow-primary), 0.2)" }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};
