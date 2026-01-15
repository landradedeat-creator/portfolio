const Footer = () => {
  return (
    <footer className="py-8 bg-secondary border-t border-border">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Lucas Andrade. Todos os direitos reservados.</p>
          <p className="text-center md:text-right">
            Tecnologia com critério. Decisão com fundamento.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
