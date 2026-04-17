import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "Sobre", href: "#sobre" },
  { label: "Conteúdo", href: "#conteudo" },
  { label: "Livro", href: "#book" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const next = !html.classList.contains("dark");
    html.classList.toggle("dark", next);
    setIsDark(next);
  };

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => scrollTo("#")}
            className="font-serif font-semibold text-foreground text-lg tracking-tight hover:opacity-70 transition-opacity"
          >
            Lucas Andrade
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors rounded-sm"
              aria-label="Alternar tema"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="https://wa.me/message/JWMGYJASEJXYL1"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-sm hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Conversar
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center text-foreground"
              aria-label="Menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-background/98 backdrop-blur-md border-b border-border">
          <nav className="container-custom py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors font-medium py-3 border-b border-border/40 last:border-0"
              >
                {link.label}
              </button>
            ))}
            <a
              href="https://wa.me/message/JWMGYJASEJXYL1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground text-sm font-semibold rounded-sm mt-3"
            >
              <MessageCircle className="w-4 h-4" />
              Agendar Conversa Estratégica
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
