import { MessageCircle, Download } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="section-padding bg-foreground text-background">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-background/50 mb-3">
              O Próximo Passo
            </p>
            <div className="w-12 h-px bg-background/20 mx-auto" />
          </div>

          {/* Two Column Layout */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-10">
            {/* Left - The Reality */}
            <div className="space-y-4">
              <p className="text-sm sm:text-base text-background/80">
                Se você chegou até aqui, duas coisas são verdadeiras:
              </p>
              <div className="space-y-2 pl-4 border-l-2 border-background/20">
                <p className="text-sm text-background/70">
                  Ou você sente que o sistema está travando mais do que ajudando.
                </p>
                <p className="text-sm text-background/70">
                  Ou você já entendeu que reclamar não muda nada.
                </p>
              </div>
            </div>

            {/* Right - The Choice */}
            <div className="space-y-4">
              <p className="text-sm text-background/70">
                O livro <span className="font-serif italic text-background">Desobediência Criativa</span> está disponível gratuitamente porque o primeiro passo é intelectual.
              </p>
              <p className="text-sm sm:text-base text-background font-semibold">
                O segundo passo é escolha.
              </p>
            </div>
          </div>

          {/* The Question */}
          <div className="bg-background/5 p-6 sm:p-8 text-center mb-8">
            <p className="text-sm text-background/60 mb-2">
              Você vai obedecer o sistema como ele está
            </p>
            <p className="heading-md text-background">
              ou vai aprender a operá-lo para mudá-lo?
            </p>
          </div>

          {/* Final Message + CTAs */}
          <div className="text-center space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-background/70">
                Se quiser conversar com alguém que já fez isso por dentro, clique abaixo e fale comigo.
              </p>
              <p className="text-sm sm:text-base text-background font-semibold">
                Vamos decidir melhor. Vamos construir legado.
              </p>
            </div>

            {/* CTAs - Consistent styling */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
              <a
                href="https://wa.me/message/JWMGYJASEJXYL1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 bg-background text-foreground font-semibold transition-all rounded-sm hover:opacity-90 hover:-translate-y-0.5 text-sm sm:text-base"
                style={{ minHeight: '48px' }}
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                Falar comigo no WhatsApp
              </a>
              <a
                href="https://drive.google.com/file/d/1o_KRoUimxXa_JpHo_qIAU7K8wiIqZjYR/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 bg-transparent text-background font-semibold border border-background/30 transition-all rounded-sm hover:border-background/60 hover:bg-background/5 text-sm sm:text-base"
                style={{ minHeight: '48px' }}
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                Baixar o livro gratuitamente
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
