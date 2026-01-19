import { MessageCircle, Download } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="heading-lg text-foreground">
            Antes de decidir, pense melhor.
          </h2>

          <div className="divider mx-auto" />

          <p className="body-lg text-muted-foreground">
            Se você está avaliando implementar tecnologia e quer decidir com segurança, podemos conversar.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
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
              Baixar o livro
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
