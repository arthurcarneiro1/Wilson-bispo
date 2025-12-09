import { motion } from "framer-motion";
import logo from "@/assets/logo.jpg";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src={logo} alt="Milênio Design" className="h-10 w-10 object-cover rounded" />
          <span className="font-display text-xl tracking-wider text-foreground">MILÊNIO DESIGN</span>
        </a>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#sobre" className="text-muted-foreground hover:text-foreground transition-colors font-body text-sm tracking-wide">
            Sobre
          </a>
          <a href="#projetos" className="text-muted-foreground hover:text-foreground transition-colors font-body text-sm tracking-wide">
            Projetos
          </a>
          <a href="#contato" className="text-muted-foreground hover:text-foreground transition-colors font-body text-sm tracking-wide">
            Contato
          </a>
        </nav>

        <a
          href="https://wa.me/556399733533"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-body text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          Fale Comigo
        </a>
      </div>
    </motion.header>
  );
};

export default Header;
