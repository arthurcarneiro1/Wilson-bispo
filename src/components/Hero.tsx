import { motion } from "framer-motion";
import bannerImage from "@/assets/banner.jpg";

const stats = [
  { value: "7+", label: "Anos de Experiência" },
  { value: "800+", label: "Projetos Entregues" },
  { value: "120+", label: "Clientes Satisfeitos" },
];

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-24 pb-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block text-primary font-body text-sm uppercase tracking-[0.2em] mb-4 font-semibold"
            >
              Designer Gráfico
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-6"
            >
              <span className="text-foreground">Wilson</span>
              <br />
              <span className="text-gradient-orange">Bispo</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg font-body leading-relaxed max-w-md mb-8"
            >
              Transformando sua identidade sonora em experiências visuais marcantes. Design estratégico para artistas que querem presença, impacto e fãs que lembram.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a
                href="#projetos"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-body font-semibold hover:opacity-90 transition-all"
              >
                Ver Trabalhos
              </a>
              <a
                href="#contato"
                className="border border-primary text-primary px-8 py-4 rounded-lg font-body font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
              >
                Entrar em Contato
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-8 md:gap-12"
            >
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="font-display text-3xl md:text-4xl text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-body text-sm">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-[3/4]">
              <img
                src={bannerImage}
                alt="Wilson Bispo trabalhando"
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>
            {/* Decorative border */}
            <div className="absolute -inset-1 rounded-2xl border border-primary/20 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
