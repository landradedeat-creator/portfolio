import lucasJiujitsu from "@/assets/lucas-jiujitsu.jpg";
import lucasTeaching from "@/assets/lucas-teaching.jpg";
import areteReflection from "@/assets/arete-reflection.jpg";

const ContentColumns = () => {
  const columns = [
    {
      title: "Tatame de Ideias",
      description: "Princípios do jiu-jitsu aplicados à liderança, disciplina e decisões sob pressão.",
      image: lucasJiujitsu,
      alt: "Lucas Andrade praticando jiu-jitsu",
    },
    {
      title: "Legal Tech Insights",
      description: "Análises diretas sobre tecnologia, direito e risco — sem hype, sem propaganda.",
      image: lucasTeaching,
      alt: "Lucas Andrade ensinando e analisando",
    },
    {
      title: "ARETÉ",
      description: "Excelência como prática diária, caráter profissional e visão de longo prazo.",
      image: areteReflection,
      alt: "Reflexão e excelência",
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center space-y-6 mb-16">
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
            Conteúdo
          </p>
          <h2 className="heading-lg text-foreground">
            Ideias que orientam decisões.
          </h2>
          <div className="divider mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {columns.map((column, index) => (
            <div
              key={index}
              className="group cursor-default"
            >
              <div className="space-y-6">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={column.image}
                    alt={column.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-serif font-medium text-foreground">
                    {column.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {column.description}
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

export default ContentColumns;
