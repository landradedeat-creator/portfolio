import { Target, Shield, Brain, GraduationCap } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Target,
      title: "Estratégia em Transformação Digital e Governança",
      subtitle: "Para organizações que precisam modernizar sem improvisar.",
      points: ["Pessoas", "Decisões", "Sustentabilidade institucional"],
      closing: "Tecnologia aqui é ferramenta — não fetiche.",
    },
    {
      icon: Shield,
      title: "Governança de Dados, LGPD e Ambientes Sensíveis",
      subtitle: "Para quem lida com dados críticos e não pode errar.",
      points: ["Modelos de governança de dados", "Estruturas de proteção jurídica e técnica", "Decisões orientadas por risco real"],
      closing: "Ideal para setores público, saúde, segurança e empresas reguladas.",
    },
    {
      icon: Brain,
      title: "Arquitetura de Decisão e Gestão de Risco",
      subtitle: "Para líderes que precisam decidir sob pressão.",
      points: ["Estruturar decisões complexas", "Reduzir incerteza", "Alinhar pessoas, processos e tecnologia"],
      closing: "Decisão ruim custa caro. Decisão bem desenhada vira vantagem competitiva.",
    },
    {
      icon: GraduationCap,
      title: "Educação Estratégica e Formação de Lideranças",
      subtitle: "Para quem quer formar times que pensam — não apenas executam.",
      points: ["Pensamento crítico", "Autonomia responsável", "Liderança distribuída"],
      closing: "Não ensino ferramentas. Ensino como usar o sistema para transformá-lo.",
    },
  ];

  return (
    <section id="servicos" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-10 lg:mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">
            Serviços
          </p>
          <h2 className="heading-lg text-foreground">
            Propostas de Impacto
          </h2>
        </div>

        {/* Services Grid - 2 columns on desktop */}
        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-background p-5 lg:p-6 border border-foreground/5 hover:border-foreground/15 transition-all duration-300"
            >
              <div className="flex gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-primary/5 text-primary">
                    <service.icon className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="font-serif text-base lg:text-lg font-semibold text-foreground leading-tight mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs lg:text-sm text-muted-foreground italic">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Points as inline list */}
                  <div className="flex flex-wrap gap-2">
                    {service.points.map((point, pointIndex) => (
                      <span
                        key={pointIndex}
                        className="text-xs px-2 py-1 bg-foreground/5 text-foreground/70 rounded-sm"
                      >
                        {point}
                      </span>
                    ))}
                  </div>

                  {/* Closing Statement */}
                  <p className="text-xs lg:text-sm text-foreground font-medium leading-relaxed pt-1">
                    {service.closing}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
