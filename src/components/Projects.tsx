import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import projeto1 from "@/assets/projeto-1.jpg";
import projeto2 from "@/assets/projeto-2.jpg";
import projeto3 from "@/assets/projeto-3.jpg";
import projeto4 from "@/assets/projeto-4.jpg";
import projeto5 from "@/assets/projeto-5.jpg";
import projeto6 from "@/assets/projeto-6.jpg";

const projects = [
  {
    id: 1,
    title: "Sessions",
    artist: "Marília Tavares",
    image: projeto1,
    tags: ["Capa", "Música"],
    link: "https://www.instagram.com/p/DSDOkOhEYS7/",
  },
  {
    id: 2,
    title: "Histórias Sinceras",
    artist: "Marília Tavares",
    image: projeto2,
    tags: ["Capa", "Sertanejo"],
    link: "https://www.instagram.com/p/DDYCKMAtZCN/",
  },
  {
    id: 3,
    title: "Ao Vivo em Goiânia",
    artist: "Eduardo Melo",
    image: projeto3,
    tags: ["Capa", "Show"],
    link: "https://www.instagram.com/p/DP1-FKsEuol/",
  },
  {
    id: 4,
    title: "Papel de Homem",
    artist: "Edson & Hudson",
    image: projeto4,
    tags: ["Capa", "Sertanejo"],
    link: "https://www.instagram.com/p/DQag03BjMMw/",
  },
  {
    id: 5,
    title: "Have You Ever Seen the Rain",
    artist: "Edson & Hudson",
    image: projeto5,
    tags: ["Capa", "Cover"],
    link: "https://www.instagram.com/p/DP193cBkmTg/",
  },
  {
    id: 6,
    title: "Ponto de Equilíbrio",
    artist: "Eduardo Melo",
    image: projeto6,
    tags: ["Capa", "Música"],
    link: "https://www.instagram.com/reel/DHJIDoyxnjS/",
  },
];

const Projects = () => {
  return (
    <section id="projetos" className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary font-body text-sm uppercase tracking-[0.2em] mb-4 font-semibold">
            Portfólio
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">
            Projetos <span className="text-gradient-orange">Selecionados</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border cursor-pointer hover:border-primary/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.artist}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              {/* Content */}
              <div className="p-5 bg-card">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl text-foreground mb-1 group-hover:text-primary transition-colors">
                      {project.title} - {project.artist}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-body bg-muted text-muted-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
