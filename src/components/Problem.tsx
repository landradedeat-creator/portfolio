const Problem = () => {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground mb-6">
              Manifesto
            </p>
            <div className="divider mx-auto" />
          </div>

          {/* Manifesto Content */}
          <div className="space-y-16">
            {/* Opening Statement */}
            <div className="text-center space-y-4">
              <p className="heading-md text-foreground">
                O sistema não é neutro.
              </p>
              <p className="heading-md text-muted-foreground">
                Ele favorece quem entende como ele funciona.
              </p>
            </div>

            <div className="divider mx-auto" />

            {/* The Three Groups */}
            <div className="space-y-6 text-center">
              <p className="body-lg text-muted-foreground">A maioria reclama.</p>
              <p className="body-lg text-muted-foreground">Alguns obedecem.</p>
              <p className="body-lg text-foreground font-medium">
                Poucos aprendem a operar o sistema para transformá-lo.
              </p>
              <p className="body-md text-foreground mt-8 italic">
                Eu trabalho com esse terceiro grupo.
              </p>
            </div>

            <div className="divider mx-auto" />

            {/* Why Organizations Fail */}
            <div className="max-w-3xl mx-auto space-y-8">
              <p className="body-lg text-foreground text-center">
                Organizações não falham por falta de tecnologia.
              </p>
              <p className="body-lg text-muted-foreground text-center">
                Falham por decisões ruins, medo institucional e incapacidade de lidar com a complexidade.
              </p>
            </div>

            {/* The Transformation */}
            <div className="bg-background p-10 lg:p-14 space-y-8">
              <p className="body-lg text-foreground text-center font-medium">
                A transformação real acontece quando:
              </p>
              <div className="space-y-4 max-w-lg mx-auto">
                <p className="body-md text-muted-foreground text-center">
                  pessoas vêm antes de processos
                </p>
                <p className="body-md text-muted-foreground text-center">
                  processos vêm antes da tecnologia
                </p>
                <p className="body-md text-foreground text-center font-medium">
                  e decisões são tomadas com clareza, não com pânico
                </p>
              </div>
            </div>

            {/* Creative Disobedience */}
            <div className="text-center space-y-6">
              <p className="body-lg text-foreground">
                É por isso que defendo a <span className="font-serif italic">desobediência criativa</span>:
              </p>
              <div className="space-y-2">
                <p className="body-md text-muted-foreground">
                  não romper regras por rebeldia,
                </p>
                <p className="body-md text-foreground font-medium">
                  mas reinterpretá-las com inteligência, técnica e coragem.
                </p>
              </div>
            </div>

            <div className="divider mx-auto" />

            {/* Closing */}
            <div className="text-center space-y-4">
              <p className="body-md text-muted-foreground">
                Se você quer apenas cumprir tabela, este não é o seu lugar.
              </p>
              <p className="body-lg text-foreground font-medium">
                Se você quer mudar o sistema sem quebrá-lo, bem-vindo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
