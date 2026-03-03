import { MessageCircle, Download } from "lucide-react";
import lucasHero from "@/assets/lucas-hero.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Hero = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section ref={ref} className="min-h-[90vh] flex items-center bg-background relative py-12 lg:py-0">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Text Content */}
          <div className={`order-2 lg:order-1 space-y-6 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground">
                Lucas Andrade
              </p>
              <h1 className="heading-xl text-foreground">
                Arquitetando decisões em ambientes complexos
              </h1>
            </div>

            <p className="body-md text-muted-foreground max-w-xl">
              Transformo tecnologia, direito e gestão em vantagem estratégica real para organizações que precisam decidir melhor, agir com segurança e deixar legado — mesmo dentro de sistemas rígidos.
            </p>

            <div className="divider" />

            <div className="space-y-2">
              <p className="text-sm sm:text-base text-foreground font-semibold">
                Não trabalho para "otimizar processos". Trabalho para mudar o jogo por dentro.
              </p>
              <p className="text-sm text-muted-foreground italic">
                Se você sente que o sistema pode funcionar melhor — e está disposto a pagar o preço para isso — continue.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a href="https://wa.me/message/JWMGYJASEJXYL1" target="_blank" rel="noopener noreferrer" className="btn-primary">
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                Agendar Conversa Estratégica
              </a>
              <a href="https://drive.google.com/file/d/1o_KRoUimxXa_JpHo_qIAU7K8wiIqZjYR/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                Baixar "Desobediência Criativa"
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className={`order-1 lg:order-2 transition-all duration-700 delay-200 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative">
              <div className="aspect-[4/5] lg:aspect-[3/4] overflow-hidden bg-muted">
                <img src={lucasHero} alt="Lucas Andrade - Estrategista em Decisão e Governança" className="w-full h-full object-cover object-top grayscale-[20%] contrast-[1.05]" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-foreground/10 -z-10 hidden sm:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
