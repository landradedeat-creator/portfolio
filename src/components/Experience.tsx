import { Shield, Database, Layers, Users } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      icon: Shield,
      title: "Decisão tecnológica em ambientes regulados",
    },
    {
      icon: Database,
      title: "Governança de dados e redução de risco operacional",
    },
    {
      icon: Layers,
      title: "Estruturação de processos críticos",
    },
    {
      icon: Users,
      title: "Capacitação de lideranças para decisões técnicas",
    },
  ];

  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
            Experiência Aplicada
          </p>
          <h2 className="heading-lg text-foreground">
            Problemas complexos.
            <br />
            <span className="text-muted-foreground">Respostas claras.</span>
          </h2>
          <div className="divider mx-auto" />
          <p className="body-md text-muted-foreground max-w-2xl mx-auto">
            Exemplos do tipo de desafio em que Lucas Andrade atua, sempre com foco em critério, risco e impacto real.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="card-minimal group cursor-default"
            >
              <div className="space-y-5">
                <div className="w-12 h-12 flex items-center justify-center border border-foreground/15 group-hover:border-foreground/30 transition-colors">
                  <exp.icon className="w-5 h-5 text-foreground/70" />
                </div>
                <p className="font-medium text-foreground leading-snug">
                  {exp.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
