import { MessageCircle, Download } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center space-y-12">
          {/* Opening */}
          <div className="space-y-6">
            <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary-foreground/60">
              O Próximo Passo
            </p>
            <div className="w-16 h-px bg-primary-foreground/20 mx-auto" />
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            <p className="body-lg text-primary-foreground/80">
              Se você chegou até aqui, duas coisas são verdadeiras:
            </p>
            
            <div className="space-y-4 max-w-2xl mx-auto">
              <p className="body-md text-primary-foreground/70">
                Ou você sente que o sistema está travando mais do que ajudando.
              </p>
              <p className="body-md text-primary-foreground/70">
                Ou você já entendeu que reclamar não muda nada.
              </p>
            </div>
          </div>

          <div className="w-16 h-px bg-primary-foreground/20 mx-auto" />

          {/* Book Reference */}
          <div className="space-y-6">
            <p className="body-md text-primary-foreground/80">
              O livro <span className="font-serif italic">Desobediência Criativa</span> está disponível gratuitamente porque o primeiro passo é intelectual.
            </p>
            <p className="body-lg text-primary-foreground font-medium">
              O segundo passo é escolha.
            </p>
          </div>

          <div className="w-16 h-px bg-primary-foreground/20 mx-auto" />

          {/* The Question */}
          <div className="space-y-4">
            <p className="body-md text-primary-foreground/70">
              Você vai obedecer o sistema como ele está
            </p>
            <p className="heading-md text-primary-foreground">
              ou vai aprender a operá-lo para mudá-lo?
            </p>
          </div>

          {/* Final Statement */}
          <div className="space-y-6 pt-4">
            <p className="body-md text-primary-foreground/80">
              Se quiser conversar com alguém que já fez isso por dentro,
              <br />
              clique abaixo e fale comigo.
            </p>
            <p className="body-lg text-primary-foreground font-medium">
              Vamos decidir melhor. Vamos construir legado.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <a
              href="https://wa.me/message/JWMGYJASEJXYL1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-primary font-medium transition-all rounded-sm hover:opacity-90 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Falar comigo no WhatsApp
            </a>
            <a
              href="https://drive.google.com/file/d/1o_KRoUimxXa_JpHo_qIAU7K8wiIqZjYR/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-primary-foreground font-medium border border-primary-foreground/30 transition-all rounded-sm hover:border-primary-foreground/60 hover:bg-primary-foreground/5"
            >
              <Download className="w-5 h-5" />
              Baixar o livro gratuitamente
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
