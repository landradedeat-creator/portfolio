const Problem = () => {
  const questions = [
    "Qual risco estamos assumindo?",
    "O que muda nos processos críticos?",
    "Como isso impacta governança e responsabilidade?",
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center space-y-10">
          <div className="space-y-6">
            <h2 className="heading-lg text-foreground text-balance">
              A tecnologia não resolve o problema.
              <br />
              <span className="text-muted-foreground">Quem resolve é quem entende o problema.</span>
            </h2>
          </div>

          <div className="divider mx-auto" />

          <p className="body-lg text-muted-foreground">
            Muitas empresas investem em tecnologia antes de responder perguntas fundamentais:
          </p>

          <ul className="space-y-4 text-left max-w-md mx-auto">
            {questions.map((question, index) => (
              <li
                key={index}
                className="flex items-start gap-4 body-md text-foreground"
              >
                <span className="text-muted-foreground font-serif text-xl mt-0.5">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{question}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4">
          <p className="body-md text-muted-foreground max-w-2xl mx-auto">
            Implementar tecnologia sem critério aumenta custo, gera retrabalho e muitas vulnerabilidades — digitais, jurídicas e operacionais.
          </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
