import { Instagram, Linkedin } from "lucide-react";
import lucasJiujitsu from "@/assets/lucas-jiujitsu.webp";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { sobre, links } from "@/content/site";

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  const socialLinks = [
    { name: "Instagram", href: links.instagram, icon: Instagram },
    { name: "LinkedIn", href: links.linkedin, icon: Linkedin },
  ];

  return (
    <section ref={ref} id="sobre" className="section-padding-sm bg-secondary scroll-mt-16">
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
                  src={lucasJiujitsu}
                  alt={sobre.fotoAlt}
                  width={768}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top grayscale-[15%] contrast-[1.02] transition-all duration-700 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03]"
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
                {sobre.eyebrow}
              </p>
              <h2 className="heading-lg text-foreground">{sobre.titulo}</h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 py-4 border-y border-foreground/10">
              {sobre.destaques.map((d) => (
                <div key={d.rotulo} className="text-center sm:text-left">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    {d.rotulo}
                  </p>
                  <p className="text-sm font-medium text-foreground">{d.valor}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 text-sm text-muted-foreground">
              {sobre.paragrafos.map((p) => (
                <p key={p.texto} className={p.destaque ? "text-foreground font-medium" : undefined}>
                  {p.texto}
                </p>
              ))}
            </div>

            <div className="bg-background p-5">
              <p className="text-sm text-foreground font-medium leading-relaxed">{sobre.box}</p>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-foreground font-medium">{sobre.pilulasRotulo}</p>
              <div className="flex flex-wrap gap-2">
                {sobre.pilulas.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 bg-foreground/5 text-foreground/80 rounded-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-foreground/10">
              <p className="text-sm text-muted-foreground">
                {sobre.linhaFinal}{" "}
                <span className="text-foreground font-medium">{sobre.linhaFinalDestaque}</span>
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
