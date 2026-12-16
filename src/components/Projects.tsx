import { Cpu, Shield, GitBranch, BookOpen, ArrowUpRight, Mail, type LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useContact } from "@/contexts/ContactContext";
import { projetos, projetosSecao, type AssuntoId } from "@/content/site";

const icones: Partial<Record<AssuntoId, LucideIcon>> = {
  truster: Cpu,
  mindmat: Shield,
  ipb: GitBranch,
  dungo: BookOpen,
};

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { abrirContato } = useContact();

  return (
    <section ref={ref} id="projetos" className="section-padding bg-secondary scroll-mt-16">
      <div className="container-custom">
        <div
          className={`text-center mb-10 lg:mb-12 transition-all duration-600 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">
            {projetosSecao.eyebrow}
          </p>
          <h2 className="heading-lg text-foreground">{projetosSecao.titulo}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {projetos.map((projeto, index) => {
            const Icone = icones[projeto.id] ?? Cpu;
            return (
              <article
                key={projeto.id}
                className={`group flex flex-col bg-background p-5 lg:p-6 border border-foreground/5 hover:border-foreground/15 transition-all duration-500 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: isVisible ? `${150 + index * 100}ms` : "0ms" }}
              >
                <div className="flex gap-4 flex-1">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-primary/5 text-primary">
                      <Icone className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-base lg:text-lg font-semibold text-foreground leading-tight mb-1">
                          {projeto.nome}
                        </h3>
                        <p className="text-xs lg:text-sm text-muted-foreground italic">
                          {projeto.tagline}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs px-2 py-1 bg-foreground/5 text-foreground/70 rounded-sm whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/70" aria-hidden="true" />
                        {projeto.status}
                      </span>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">
                          {projetosSecao.rotuloOQueE}
                        </p>
                        <p className="text-sm text-foreground/80 leading-relaxed">{projeto.oQueE}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">
                          {projetosSecao.rotuloPraQuem}
                        </p>
                        <p className="text-sm text-foreground/80">{projeto.praQuem}</p>
                      </div>
                      {projeto.prova && (
                        <p className="text-xs lg:text-sm text-foreground font-medium">{projeto.prova}</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-4 mt-4 border-t border-foreground/5 sm:pl-14 lg:pl-16">
                  {projeto.acoes.map((acao) =>
                    "href" in acao ? (
                      <a
                        key={acao.label}
                        href={acao.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:opacity-70 transition-opacity"
                      >
                        {acao.label}
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        key={acao.label}
                        type="button"
                        onClick={() => abrirContato(acao.assunto)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        {acao.label}
                      </button>
                    )
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
