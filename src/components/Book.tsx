import { Download } from "lucide-react";
import bookCover from "@/assets/book-cover.jpg";

const Book = () => {
  return (
    <section id="book" className="section-padding-sm bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="space-y-5">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-primary-foreground/60">
                Livro
              </p>
              <h2 className="heading-lg">
                Pensar é um ato de coragem.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base">
              <p className="text-primary-foreground/85">
                "Desobediência Criativa" não é sobre quebrar regras. É sobre pensar criticamente dentro delas.
              </p>
              <p className="text-primary-foreground/70">
                O PDF é disponibilizado gratuitamente porque autoridade se demonstra — não se anuncia.
              </p>
            </div>

            <a
              href="https://drive.google.com/file/d/1o_KRoUimxXa_JpHo_qIAU7K8wiIqZjYR/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 bg-primary-foreground text-primary font-semibold transition-all rounded-sm hover:opacity-90 hover:-translate-y-0.5 text-sm sm:text-base"
              style={{ minHeight: '48px' }}
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              Baixar PDF gratuito
            </a>
          </div>

          {/* Book Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="w-full max-w-xs">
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
