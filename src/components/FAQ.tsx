import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const faqs = [
  {
    question: "Como funciona uma consultoria com você?",
    answer:
      "Começa com uma conversa estratégica de diagnóstico — sem compromisso. Entendo o contexto, os desafios e os objetivos da sua organização. A partir disso, proponho um formato de trabalho adequado: mentoria contínua, projeto pontual ou uma jornada de transformação mais longa.",
  },
  {
    question: "Para quem são os seus serviços?",
    answer:
      "Para líderes, gestores e organizações que precisam tomar decisões melhores em ambientes complexos. Atendo setores público, saúde, segurança, jurídico e empresas reguladas — especialmente quem lida com dados sensíveis e risco institucional.",
  },
  {
    question: "O que é 'Desobediência Criativa'?",
    answer:
      "É o conceito central do meu trabalho e do livro gratuito. Não é sobre quebrar regras por rebeldia — é sobre reinterpretá-las com inteligência, técnica e coragem para transformar sistemas por dentro. Quem opera o sistema com critério tem mais poder do que quem apenas obedece ou recusa.",
  },
  {
    question: "Por que o livro é gratuito?",
    answer:
      "Porque autoridade se demonstra, não se anuncia. O primeiro passo para uma transformação real é intelectual — e não deveria haver barreira financeira para isso. O PDF está disponível para qualquer pessoa que queira pensar melhor sobre tecnologia, decisão e sistemas.",
  },
  {
    question: "Você atende fora do Rio de Janeiro?",
    answer:
      "Sim. A maioria dos projetos pode ser conduzida de forma remota, com encontros presenciais quando necessário. Já atendi organizações em diferentes estados e o modelo híbrido funciona muito bem para a natureza estratégica do trabalho.",
  },
];

const FAQ = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} id="faq" className="section-padding-sm bg-secondary">
      <div className="container-custom">
        <div
          className={`text-center mb-10 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">
            Dúvidas Frequentes
          </p>
          <h2 className="heading-lg text-foreground">Perguntas & Respostas</h2>
        </div>

        <div
          className={`max-w-3xl mx-auto transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border border-foreground/5 px-6 data-[state=open]:border-foreground/10 transition-colors"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-semibold text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
