import { Download } from "lucide-react";
import bookCover from "@/assets/book-cover.jpg";

const Book = () => {
  return (
    <section id="book" className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-sm font-medium tracking-widest uppercase opacity-70">
                Livro
              </p>
              <h2 className="heading-lg">
                Pensar é um ato de coragem.
              </h2>
            </div>

            <div className="w-16 h-px bg-primary-foreground/30" />

            <div className="space-y-6 body-md opacity-85">
              <p>
                "Desobediência Criativa" não é sobre quebrar regras.
                <br />
                É sobre pensar criticamente dentro delas.
              </p>
              <p className="opacity-70">
                O PDF é disponibilizado gratuitamente porque autoridade se demonstra — não se anuncia.
              </p>
            </div>

            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-primary font-medium transition-all rounded-sm hover:opacity-90 hover:-translate-y-0.5"
            >
              <Download className="w-5 h-5" />
              Baixar PDF gratuito
            </a>
          </div>

          {/* Book Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="w-full max-w-sm">
              <div className="aspect-square overflow-hidden">
                <img
                  src={bookCover}
                  alt="Desobediência Criativa - Livro de Lucas Andrade"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Book;
