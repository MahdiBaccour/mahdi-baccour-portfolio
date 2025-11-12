import { motion } from "framer-motion";
import { GraduationCap, Heart, Languages } from "lucide-react";

import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export const About = () => {
  const { t, language } = useLanguage();

  const education = [
    { year: '2025', degree: language === 'fr' ? 'Licence en Technologie de l\'Informatique' : 'Bachelor in Information Technology', spec: language === 'fr' ? 'Développement des Systèmes d\'Information' : 'Information Systems Development' },
    { year: '2022', degree: language === 'fr' ? 'Baccalauréat en Sciences Expérimentales' : 'High School Diploma in Experimental Sciences' },
  ];

  const languages = [
    { name: language === 'fr' ? 'Arabe' : 'Arabic', level: language === 'fr' ? 'Natif' : 'Native' },
    { name: language === 'fr' ? 'Français' : 'French', level: language === 'fr' ? 'Courant' : 'Fluent' },
    { name: language === 'fr' ? 'Anglais' : 'English', level: language === 'fr' ? 'Courant' : 'Fluent' },
  ];

  const interests = language === 'fr' 
    ? ['Hacking éthique', 'Cybersécurité IoT', 'Musique', 'Sport', 'Méditation', 'Développement personnel']
    : ['Ethical Hacking', 'IoT Cybersecurity', 'Music', 'Sports', 'Meditation', 'Personal Development'];

  return (
    <motion.section
      key={`about-${language}`}
      id="about"
      className="relative py-20 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      }}
    >
      <div className="container mx-auto">
        <motion.h2
          className="mb-12 text-center text-4xl font-bold"
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
        >
          {t("about.title")}
        </motion.h2>

        <motion.div
          className="mb-12 grid gap-8 md:grid-cols-2"
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
            className="h-full"
          >
            <Card className="section-container section-gradient h-full border-border/60 bg-background/70 p-6">
              <h3 className="mb-4 flex items-center gap-2 text-2xl font-semibold">
                <GraduationCap className="h-6 w-6 text-primary" />
                {t("about.profile")}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{t("about.bio")}</p>
            </Card>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
            className="h-full"
          >
            <Card className="section-container section-gradient h-full border-border/60 bg-background/70 p-6">
              <h3 className="mb-4 flex items-center gap-2 text-2xl font-semibold">
                <GraduationCap className="h-6 w-6 text-primary" />
                {t("about.education")}
              </h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.year}
                    variants={{
                      hidden: { opacity: 0, x: -12 },
                      visible: { opacity: 1, x: 0, transition: { delay: index * 0.05 } },
                    }}
                    className="relative border-l-2 border-primary/60 pl-4"
                  >
                    <span className="absolute -left-2 top-1.5 h-3 w-3 rounded-full bg-primary" />
                    <p className="font-semibold text-primary">{edu.year}</p>
                    <p className="text-foreground">{edu.degree}</p>
                    {edu.spec && <p className="text-sm text-muted-foreground">{edu.spec}</p>}
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-2"
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}>
            <Card className="section-container section-gradient border-border/60 bg-background/70 p-6">
              <h3 className="mb-4 flex items-center gap-2 text-2xl font-semibold">
                <Languages className="h-6 w-6 text-primary" />
                {t("about.languages")}
              </h3>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <motion.div
                    key={lang.name}
                    className="flex items-center justify-between rounded-lg border border-border/40 bg-background/60 px-4 py-2"
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    <span className="text-foreground">{lang.name}</span>
                    <span className="text-sm font-medium text-primary">{lang.level}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}>
            <Card className="section-container section-gradient border-border/60 bg-background/70 p-6">
              <h3 className="mb-4 flex items-center gap-2 text-2xl font-semibold">
                <Heart className="h-6 w-6 text-primary" />
                {t("about.interests")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <motion.span
                    key={interest}
                    className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary"
                    whileHover={{ y: -4, boxShadow: "0 10px 30px rgba(var(--glow-primary), 0.2)" }}
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};
