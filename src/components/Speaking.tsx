import { Mic, ArrowDown } from "lucide-react";
import lucasEvento from "@/assets/lucas-evento.webp";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useContact } from "@/contexts/ContactContext";
import { palestras } from "@/content/site";

const Speaking = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { abrirContato } = useContact();

  return (
    <section ref={ref} id="palestras" className="section-padding-sm bg-background scroll-mt-16">
      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center mb-10 lg:mb-12">
          <div
            className={`lg:col-span-2 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative max-w-md mx-auto lg:max-w-none group">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={lucasEvento}
                  alt={palestras.fotoAlt}
                  width={1086}
                  height={724}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale-[15%] contrast-[1.02] transition-all duration-700 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 w-24 h-24 border border-foreground/10 -z-10 hidden sm:block" />
            </div>
          </div>

          <div
            className={`lg:col-span-3 space-y-5 transition-all duration-700 delay-200 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground">
                {palestras.eyebrow}
              </p>
              <h2 className="heading-lg text-foreground">{palestras.titulo}</h2>
            </div>
            <p className="body-md text-muted-foreground">{palestras.texto}</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => abrirContato("palestras")}
                className="btn-primary"
              >
                <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
                {palestras.cta}
              </button>
              <a
                href="#kit"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {palestras.linkKit}
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <p
          className={`text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-5 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {palestras.temasRotulo}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {palestras.temas.map((tema, index) => (
            <div
              key={tema.titulo}
              className={`bg-secondary p-5 border border-foreground/5 hover:border-foreground/15 transition-all duration-500 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: isVisible ? `${150 + index * 100}ms` : "0ms" }}
            >
              <h3 className="font-serif text-base font-semibold text-foreground leading-tight mb-2">
                {tema.titulo}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{tema.resumo}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speaking;
