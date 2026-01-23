const Services = () => {
  const services = [
    {
      title: "Estratégia em Transformação Digital e Governança",
      subtitle: "Para organizações que precisam modernizar sem improvisar.",
      description: "Desenho e acompanho estratégias de transformação digital com foco em:",
      points: ["pessoas", "decisões", "sustentabilidade institucional"],
      closing: "Tecnologia aqui é ferramenta — não fetiche.",
    },
    {
      title: "Governança de Dados, LGPD e Ambientes Sensíveis",
      subtitle: "Para quem lida com dados críticos e não pode errar.",
      description: "Atuo na construção de:",
      points: [
        "modelos de governança de dados",
        "estruturas de proteção jurídica e técnica",
        "decisões orientadas por risco real, não por checklist",
      ],
      closing: "Ideal para setores público, saúde, segurança e empresas reguladas.",
    },
    {
      title: "Arquitetura de Decisão e Gestão de Risco",
      subtitle: "Para líderes que precisam decidir sob pressão.",
      description: "Ajudo gestores a:",
      points: [
        "estruturar decisões complexas",
        "reduzir incerteza",
        "alinhar pessoas, processos e tecnologia",
      ],
      closing: "Decisão ruim custa caro.\nDecisão bem desenhada vira vantagem competitiva.",
    },
    {
      title: "Educação Estratégica e Formação de Lideranças",
      subtitle: "Para quem quer formar times que pensam — não apenas executam.",
      description: "Aulas, workshops e programas baseados nos princípios da desobediência criativa:",
      points: [
        "pensamento crítico",
        "autonomia responsável",
        "liderança distribuída",
      ],
      closing: "Não ensino ferramentas.\nEnsino como usar o sistema para transformá-lo.",
    },
  ];

  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-20">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground">
            Serviços
          </p>
          <h2 className="heading-lg text-foreground">
            Propostas de Impacto
          </h2>
          <div className="divider mx-auto" />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative p-8 lg:p-10 border border-foreground/10 hover:border-foreground/20 transition-all duration-500"
            >
              {/* Service Number */}
              <span className="absolute top-8 right-8 text-6xl font-serif text-foreground/5 group-hover:text-foreground/10 transition-colors duration-500">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="space-y-6 relative z-10">
                {/* Title */}
                <h3 className="font-serif text-xl lg:text-2xl text-foreground leading-tight pr-12">
                  {service.title}
                </h3>

                {/* Subtitle */}
                <p className="text-sm font-medium text-foreground/80 italic">
                  {service.subtitle}
                </p>

                {/* Description */}
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>

                {/* Points */}
                <ul className="space-y-2 pl-4 border-l-2 border-foreground/10">
                  {service.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="text-foreground/70 text-sm"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Closing Statement */}
                <p className="text-foreground font-medium text-sm leading-relaxed whitespace-pre-line pt-2">
                  {service.closing}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
