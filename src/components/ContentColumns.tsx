import lucasJiujitsu from "@/assets/lucas-jiujitsu.jpg";
import lucasTeaching from "@/assets/lucas-teaching.jpg";
import areteReflection from "@/assets/arete-reflection.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const ContentColumns = () => {
  const { ref, isVisible } = useScrollAnimation();

  const columns = [
    { title: "Tatame de Ideias", description: "Princípios do jiu-jitsu aplicados à liderança, disciplina e decisões sob pressão.", image: lucasJiujitsu, alt: "Lucas Andrade praticando jiu-jitsu" },
    { title: "Legal Tech Insights", description: "Análises diretas sobre tecnologia, direito e risco — sem hype, sem propaganda.", image: lucasTeaching, alt: "Lucas Andrade ensinando e analisando" },
    { title: "ARETÉ", description: "Excelência como prática diária, caráter profissional e visão de longo prazo.", image: areteReflection, alt: "Reflexão e excelência" },
  ];

  return (
    <section ref={ref} id="conteudo" className="section-padding-sm bg-background">
      <div className="container-custom">
        <div className={`text-center mb-8 transition-all duration-600 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">Conteúdo</p>
          <h2 className="heading-lg text-foreground">Ideias que orientam decisões.</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {columns.map((column, index) => (
            <div
              key={index}
              className={`group cursor-default transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? `${200 + index * 150}ms` : '0ms' }}
            >
              <div className="space-y-4">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={column.image} alt={column.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-serif font-semibold text-foreground">{column.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{column.description}</p>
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
