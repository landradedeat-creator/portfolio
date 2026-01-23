import { MessageCircle, Download } from "lucide-react";
import lucasHero from "@/assets/lucas-hero.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center bg-background relative">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-20 lg:py-0">
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-10">
            <div className="space-y-8 animate-fade-in-up">
              {/* Name */}
              <p className="text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground">
                Lucas Andrade
              </p>
              
              <h1 className="heading-xl text-foreground">
                Arquitetando decisões em ambientes complexos
              </h1>
              
              <p className="body-lg text-muted-foreground max-w-xl leading-relaxed">
                Transformo tecnologia, direito e gestão em vantagem estratégica real para organizações que precisam decidir melhor, agir com segurança e deixar legado — mesmo dentro de sistemas rígidos.
              </p>
            </div>

            <div className="divider animate-fade-in-up animation-delay-100" />

            <div className="space-y-6 animate-fade-in-up animation-delay-200">
              <p className="body-md text-foreground font-medium">
                Não trabalho para "otimizar processos".
                <br />
                Trabalho para mudar o jogo por dentro.
              </p>
              
              <p className="body-md text-muted-foreground italic">
                Se você sente que o sistema pode funcionar melhor — e está disposto a pagar o preço para isso — continue.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-300">
              <a
                href="https://wa.me/message/JWMGYJASEJXYL1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="w-5 h-5" />
                Falar comigo no WhatsApp
              </a>
              <a
                href="https://drive.google.com/file/d/1o_KRoUimxXa_JpHo_qIAU7K8wiIqZjYR/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download className="w-5 h-5" />
                Baixar "Desobediência Criativa"
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 animate-fade-in-up animation-delay-200">
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={lucasHero}
                  alt="Lucas Andrade - Estrategista em Decisão e Governança"
                  className="w-full h-full object-cover object-top grayscale-[20%] contrast-[1.05]"
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border border-foreground/10 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
