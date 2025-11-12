import { motion } from "framer-motion";

import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

export const Projects = () => {
  const { t, language } = useLanguage();

  const projects = [
    {
      title: language === 'fr' ? 'Application E-commerce avec Docker' : 'E-commerce Application with Docker',
      description: language === 'fr' 
        ? 'Développement d\'une application web complète utilisant Docker et PrestaShop pour la gestion de boutique en ligne'
        : 'Development of a complete web application using Docker and PrestaShop for online store management',
      tech: ['Docker', 'PrestaShop', 'PHP', 'MySQL'],
      company: 'SIFAST',
    },
    {
      title: language === 'fr' ? 'Plateforme de Gestion Commerciale IA' : 'AI Commercial Management Platform',
      description: language === 'fr'
        ? 'Application web assistée par intelligence artificielle pour optimiser la gestion des transactions commerciales'
        : 'AI-assisted web application to optimize commercial transaction management',
      tech: ['React', 'Node.js', 'AI/ML', 'PostgreSQL'],
      company: 'MTD Group',
    },
    {
      title: language === 'fr' ? 'Infrastructure IT Bancaire' : 'Banking IT Infrastructure',
      description: language === 'fr'
        ? 'Maintenance et support des systèmes informatiques dans un environnement bancaire'
        : 'Maintenance and support of computer systems in a banking environment',
      tech: ['Hardware', 'Network', 'Security', 'Support'],
      company: 'BIAT',
    },
  ];

  return (
    <motion.section
      key={`projects-${language}`}
      id="projects"
      className="relative bg-secondary/20 py-20 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
    >
      <div className="container mx-auto">
        <motion.h2
          className="mb-12 text-center text-4xl font-bold"
          variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
        >
          {t("projects.title")}
        </motion.h2>

        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            >
              <Card className="section-container group h-full border-border/60 bg-background/70 p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-foreground transition-colors duration-200 group-hover:text-primary">
                    {project.title}
                  </h3>
                </div>
                <p className="mb-3 text-sm font-medium text-primary">{project.company}</p>
                <p className="mb-4 text-sm text-muted-foreground md:text-base">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/50 bg-secondary/60 px-2 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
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
