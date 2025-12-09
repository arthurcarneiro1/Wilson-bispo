import logo from "@/assets/logo.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/50 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Milênio Design" className="h-10 w-10 object-cover rounded" />
            <span className="font-display text-lg tracking-wider text-foreground">MILÊNIO DESIGN</span>
          </div>

          <p className="text-muted-foreground font-body text-sm">
            © {currentYear} Wilson Bispo. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
