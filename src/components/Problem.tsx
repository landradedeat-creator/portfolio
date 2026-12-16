import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { manifesto } from "@/content/site";

const Problem = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="manifesto" className="section-padding-sm bg-background scroll-mt-16">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className={`text-center mb-8 transition-all duration-600 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">{manifesto.eyebrow}</p>
            <div className="divider mx-auto" />
          </div>

          <div className={`grid md:grid-cols-2 gap-8 lg:gap-12 transition-all duration-700 delay-150 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="heading-md text-foreground">{manifesto.titulo}</p>
                <p className="body-md text-muted-foreground">{manifesto.subtitulo}</p>
              </div>
              <div className="space-y-2 pl-4 border-l-2 border-foreground/10">
                {manifesto.lista.map((linha) => (
                  <p key={linha} className="text-sm text-muted-foreground">{linha}</p>
                ))}
                <p className="text-sm text-foreground font-semibold">{manifesto.listaDestaque}</p>
              </div>
              <p className="text-sm text-foreground italic font-medium">{manifesto.italico}</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm sm:text-base text-foreground font-semibold">{manifesto.direitaTitulo}</p>
                <p className="text-sm text-muted-foreground">{manifesto.direitaTexto}</p>
              </div>
              <div className="bg-secondary p-5 space-y-4">
                <p className="text-sm text-foreground font-semibold">{manifesto.boxTitulo}</p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {manifesto.boxLista.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  <li className="text-foreground font-medium">{manifesto.boxDestaque}</li>
                </ul>
              </div>
            </div>
          </div>

          <div className={`mt-10 pt-8 border-t border-foreground/10 transition-all duration-700 delay-300 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div className="space-y-3">
                <p className="body-md text-foreground">{manifesto.faixaAntes} <span className="font-serif italic">{manifesto.faixaTermo}</span>:</p>
                <p className="text-sm text-muted-foreground">{manifesto.faixaComplemento}</p>
              </div>
              <div className="bg-primary text-primary-foreground p-5 text-center">
                <p className="text-xs text-primary-foreground/60 mb-2">{manifesto.boxEscuroPequeno}</p>
                <p className="text-sm font-semibold">{manifesto.boxEscuroForte}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
