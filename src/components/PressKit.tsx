import { useRef, useState } from "react";
import { Copy, Check, Download, Archive, ArrowUp, Mail } from "lucide-react";
import kitVertical from "@/assets/kit-vertical.webp";
import kitHorizontal from "@/assets/kit-horizontal.webp";
import kitEvento from "@/assets/kit-evento.webp";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useContact } from "@/contexts/ContactContext";
import { kit, instagramHandle, links, type Bio } from "@/content/site";

const miniaturas = [kitVertical, kitHorizontal, kitEvento];

type EstadoCopia = "idle" | "copiado" | "falhou";

const BioBloco = ({ bio }: { bio: Bio }) => {
  const [estado, setEstado] = useState<EstadoCopia>("idle");
  const textoRef = useRef<HTMLParagraphElement>(null);

  const selecionarTexto = () => {
    const el = textoRef.current;
    if (!el) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(bio.texto);
      setEstado("copiado");
      window.setTimeout(() => setEstado("idle"), 2000);
    } catch {
      selecionarTexto();
      setEstado("falhou");
    }
  };

  return (
    <div className="bg-background p-5 lg:p-6 border border-foreground/5 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="font-serif text-base lg:text-lg font-semibold text-foreground leading-tight">
            {bio.titulo}
          </h3>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mt-1">{bio.uso}</p>
        </div>
        <button
          type="button"
          onClick={copiar}
          className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-foreground/15 rounded-sm text-foreground/80 hover:border-foreground/30 hover:bg-foreground/5 transition-all"
        >
          {estado === "copiado" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {estado === "copiado" ? kit.botoes.copiado : kit.botoes.copiar}
        </button>
      </div>
      <p ref={textoRef} className="text-sm text-muted-foreground leading-relaxed flex-1 whitespace-pre-line">
        {bio.texto}
      </p>
      <p className="sr-only" aria-live="polite">
        {estado === "copiado" ? `${bio.titulo}: ${kit.botoes.copiado}` : ""}
      </p>
      {estado === "falhou" && (
        <p className="mt-3 text-xs text-foreground font-medium">{kit.botoes.copiarFalhou}</p>
      )}
    </div>
  );
};

const PressKit = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { abrirContato } = useContact();

  return (
    <section ref={ref} id="kit" className="section-padding-sm bg-secondary scroll-mt-16">
      <div className="container-custom">
        <div
          className={`text-center max-w-2xl mx-auto mb-10 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">
            {kit.eyebrow}
          </p>
          <h2 className="heading-lg text-foreground mb-4">{kit.titulo}</h2>
          <p className="body-md text-muted-foreground">{kit.texto}</p>
        </div>

        {/* Bios */}
        <div
          className={`grid md:grid-cols-2 gap-4 lg:gap-5 mb-10 transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {kit.bios.map((bio) => (
            <BioBloco key={bio.id} bio={bio} />
          ))}
        </div>

        {/* Fotos */}
        <div
          className={`transition-all duration-700 delay-300 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground">
              {kit.fotosRotulo}
            </p>
            <a href={kit.zip} download className="btn-primary self-start sm:self-auto">
              <Archive className="w-4 h-4 sm:w-5 sm:h-5" />
              {kit.botoes.baixarTudo}
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
            {kit.fotos.map((foto, i) => (
              <figure key={foto.arquivo} className="bg-background border border-foreground/5 group">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={miniaturas[i]}
                    alt={foto.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">{foto.label}</p>
                    <p className="text-xs text-muted-foreground">{foto.dimensoes}</p>
                  </div>
                  <a
                    href={foto.arquivo}
                    download
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-foreground/15 rounded-sm text-foreground/80 hover:border-foreground/30 hover:bg-foreground/5 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {kit.botoes.baixar}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Rodapé do kit */}
        <div className="mt-10 pt-6 border-t border-foreground/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-muted-foreground">
          <p>
            {kit.marque}{" "}
            <a
              href={links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-semibold hover:opacity-70 transition-opacity"
            >
              {instagramHandle}
            </a>{" "}
            {kit.marqueDepois}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#palestras"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
              {kit.linkTemas}
            </a>
            <button
              type="button"
              onClick={() => abrirContato("kit")}
              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:opacity-70 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              {kit.outraCoisa}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PressKit;
