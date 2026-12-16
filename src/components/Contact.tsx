import { ArrowUpRight, Instagram } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useContact } from "@/contexts/ContactContext";
import { contato, links } from "@/content/site";

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { abrirContato } = useContact();

  return (
    <section
      ref={ref}
      id="contato"
      className="section-padding bg-foreground text-background scroll-mt-16"
    >
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          <div
            className={`mb-8 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-background/50 mb-3">
              {contato.eyebrow}
            </p>
            <h2 className="heading-lg text-background mb-4">{contato.titulo}</h2>
            <p className="text-sm sm:text-base text-background/70">{contato.texto}</p>
          </div>

          <div
            className={`space-y-4 transition-all duration-700 delay-150 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <button
              type="button"
              onClick={() => abrirContato("outro")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 bg-background text-foreground font-semibold transition-all rounded-sm hover:opacity-90 hover:-translate-y-0.5 text-sm sm:text-base"
              style={{ minHeight: "48px" }}
            >
              {contato.botao}
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <p className="text-xs text-background/50">{contato.privacidade}</p>
          </div>

          <div className="mt-10 pt-8 border-t border-background/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-background/70">
            <p>
              {contato.alternativaEmail}{" "}
              <a
                href={`mailto:${links.email}`}
                className="text-background font-medium underline-offset-2 hover:underline select-all"
              >
                {links.email}
              </a>
            </p>
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-background/70 hover:text-background transition-colors"
            >
              <Instagram className="w-4 h-4" />
              {contato.alternativaInstagram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
