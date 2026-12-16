import { Instagram, Linkedin } from "lucide-react";
import { links, rodape } from "@/content/site";

const Footer = () => {
  return (
    <footer className="py-8 bg-secondary border-t border-border">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Lucas Andrade</p>
          <div className="text-center space-y-1">
            <p className="font-serif italic">{rodape.frase}</p>
            <a
              href={rodape.fotoCredito.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-muted-foreground/80 hover:text-foreground transition-colors"
            >
              {rodape.fotoCredito.label}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
