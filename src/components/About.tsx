import { Instagram, Linkedin } from "lucide-react";
import lucasAbout from "@/assets/lucas-about.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const ThreadsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068V12c.003-3.436.85-6.23 2.517-8.308C5.871 1.55 8.644.358 12.186.334h.014c2.657.015 4.936.786 6.778 2.292 1.755 1.435 2.967 3.47 3.606 6.047l-1.941.486c-1.073-4.297-4.018-6.854-8.443-6.883h-.01c-2.948.02-5.186.979-6.65 2.851-1.37 1.75-2.067 4.167-2.07 7.185v.056c.003 3.093.705 5.564 2.086 7.346 1.46 1.884 3.704 2.85 6.67 2.87h.008c2.472-.016 4.412-.697 5.767-2.025 1.257-1.232 1.895-2.9 1.895-4.96 0-1.197-.29-2.15-.863-2.833-.512-.61-1.218-.943-2.098-1.01-.23 1.086-.693 2.01-1.378 2.747-.94 1.01-2.233 1.566-3.85 1.655-1.203.067-2.32-.238-3.14-.858-.88-.666-1.377-1.638-1.399-2.738-.035-1.758 1.322-3.272 3.526-3.934.986-.296 2.058-.44 3.19-.429 1.12.012 2.123.166 2.996.46.004-.24.002-.482-.008-.724-.065-1.604-.467-2.802-1.194-3.561-.672-.703-1.644-1.06-2.888-1.063h-.033c-1.04.003-1.948.282-2.698.828-.701.51-1.18 1.208-1.424 2.074l-1.903-.523c.339-1.205 1.003-2.193 1.976-2.94 1.037-.796 2.294-1.201 3.738-1.206h.047c1.74.006 3.113.531 4.08 1.562.919.98 1.42 2.394 1.49 4.202.008.212.011.427.008.647.96.498 1.72 1.184 2.253 2.04.623 1.002.94 2.24.94 3.682 0 2.527-.822 4.606-2.444 6.18-1.692 1.642-4.058 2.485-7.035 2.504zm.653-8.087c.978-.048 1.743-.392 2.277-.979.478-.524.79-1.234.93-2.118-.605-.157-1.27-.25-1.987-.278-1.19-.046-2.224.117-2.992.469-1.092.5-1.653 1.296-1.634 2.32.013.618.272 1.133.75 1.495.535.406 1.287.59 2.173.59.158 0 .32-.003.483-.01z" />
  </svg>
);

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/lucas_andrade.lgpd", icon: Instagram },
    { name: "Threads", href: "https://www.threads.com/@lucas_andrade.lgpd", icon: ThreadsIcon },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/lucas-andrade-49663a205", icon: Linkedin },
  ];

  return (
    <section ref={ref} id="sobre" className="section-padding-sm bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Image */}
          <div
            className={`lg:col-span-2 lg:sticky lg:top-20 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative max-w-sm mx-auto lg:max-w-none group">
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={lucasAbout}
                  alt="Lucas Andrade"
                  className="w-full h-full object-cover grayscale-[15%] contrast-[1.02] transition-all duration-700 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute -top-3 -left-3 w-24 h-24 border border-foreground/10 -z-10 hidden sm:block" />
              <div className="absolute -bottom-3 -right-3 w-24 h-24 border border-foreground/10 -z-10 hidden sm:block" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`lg:col-span-3 space-y-6 transition-all duration-700 delay-200 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground">
                Sobre
              </p>
              <h2 className="heading-lg text-foreground">Sou Lucas Andrade.</h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 py-4 border-y border-foreground/10">
              <div className="text-center sm:text-left">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                  Formação
                </p>
                <p className="text-sm font-medium text-foreground">
                  Proteção de dados, Tecnologia e Direito
                </p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                  Método
                </p>
                <p className="text-sm font-medium text-foreground">
                  Gestão de problemas do mundo Real
                </p>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                  Especialização
                </p>
                <p className="text-sm font-medium text-foreground">
                  IA, automações e VibeCoding
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-muted-foreground">
              <p className="text-foreground font-medium">
                Fui o primeiro Encarregado de Proteção de Dados da história da
                SEPOL/RJ — não por indicação política, mas por entender antes de
                muitos para onde o sistema estava indo.
              </p>
              <p>
                Enquanto a maioria ainda discutia se a transformação digital era
                "moda", eu já estava resolvendo: governança de dados em ambientes
                sensíveis, decisões estratégicas sob risco jurídico e
                implementação de tecnologia em estruturas avessas à mudança.
              </p>
              <p className="text-foreground font-medium">
                Aprendi cedo que o sistema é feito de pessoas — e que quem
                entende pessoas consegue mudar instituições.
              </p>
            </div>

            <div className="bg-secondary p-5 space-y-3">
              <p className="text-sm text-muted-foreground">
                Essa trajetória deu origem ao livro{" "}
                <span className="text-foreground font-serif italic">
                  Desobediência Criativa
                </span>
                , disponível gratuitamente porque:
              </p>
              <p className="text-sm text-foreground font-semibold">
                Conhecimento certo, na mão certa, muda estruturas inteiras.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-foreground font-medium">
                Meu trabalho hoje é ajudar líderes, gestores e organizações a:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Enxergar riscos invisíveis",
                  "Tomar decisões melhores",
                  "Construir soluções reais",
                ].map((item, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1.5 bg-foreground/5 text-foreground/80 rounded-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-foreground/10">
              <p className="text-sm text-muted-foreground">
                O convite não é para concordar comigo.{" "}
                <span className="text-foreground font-medium">
                  É para operar a mudança.
                </span>
              </p>
              <div className="flex items-center gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={link.name}
                  >
                    <link.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
