import { motion } from "framer-motion";
import { Palette, Sparkles, Target, Zap } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Identidade Visual",
    description: "Logos e branding completo",
  },
  {
    icon: Sparkles,
    title: "Design Digital",
    description: "Capas e artes para streaming",
  },
  {
    icon: Target,
    title: "Marketing Musical",
    description: "Materiais promocionais",
  },
  {
    icon: Zap,
    title: "Motion Design",
    description: "Animações e vídeos",
  },
];

const About = () => {
  return (
    <section id="sobre" className="min-h-screen flex items-center justify-center py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block text-primary font-body text-sm uppercase tracking-[0.2em] mb-4 font-semibold"
          >
            Sobre Mim
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.1] mb-6"
          >
            <span className="text-foreground">Criatividade que </span>
            <span className="text-gradient-orange">conecta artistas</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-1 bg-primary rounded-full mb-8 mx-auto"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 mb-12"
          >
            <p className="text-muted-foreground text-base md:text-lg font-body leading-relaxed">
              Sou <strong className="text-foreground">Wilson Bispo</strong>, designer especializado em transformar identidade musical em experiências visuais fortes e inesquecíveis. Com mais de 7 anos de experiência, desenvolvi uma abordagem única que combina criatividade estratégica com execução impecável.
            </p>
            
            <p className="text-muted-foreground text-base md:text-lg font-body leading-relaxed">
              Acredito que o design na música vai além do visual — ele cria narrativa, fortalece presença e constrói conexão. Cada projeto é uma oportunidade de criar algo que não apenas pareça bonito, mas que também funcione e conecte o público com a sua música.
            </p>
          </motion.div>

          {/* Service Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors mx-auto">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-body font-semibold text-foreground text-lg mb-1">
                  {service.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
