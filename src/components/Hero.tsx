import { MessageCircle, Download } from "lucide-react";
import lucasHero from "@/assets/lucas-hero.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center bg-background">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 lg:py-0">
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-8">
            <div className="space-y-6 animate-fade-in-up">
              <h1 className="heading-xl text-foreground text-balance">
                Tecnologia é ferramenta.
                <br />
                <span className="text-muted-foreground">Decisão é critério.</span>
              </h1>
              
              <p className="body-lg text-muted-foreground max-w-xl">
                Ajudando líderes a implementar tecnologia com segurança e eficácia — não por moda, mas por necessidade real.
              </p>
            </div>

            <div className="divider animate-fade-in-up animation-delay-100" />

            <p className="body-md text-muted-foreground max-w-lg animate-fade-in-up animation-delay-200">
              Transformar processos com tecnologia exige mais do que software.
              Exige governança, clareza de risco e decisão fundamentada.
            </p>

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
              <div className="aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={lucasHero}
                  alt="Lucas Andrade - Consultor em Tecnologia e Governança"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Subtle decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-foreground/10 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
