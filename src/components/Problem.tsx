const Problem = () => {
  return (
    <section className="section-padding-sm bg-background">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-3">
              Manifesto
            </p>
            <div className="divider mx-auto" />
          </div>

          {/* Compact Manifesto Grid */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column - The Reality */}
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="heading-md text-foreground">
                  O sistema não é neutro.
                </p>
                <p className="body-md text-muted-foreground">
                  Ele favorece quem entende como ele funciona.
                </p>
              </div>

              <div className="space-y-2 pl-4 border-l-2 border-foreground/10">
                <p className="text-sm text-muted-foreground">A maioria reclama.</p>
                <p className="text-sm text-muted-foreground">Alguns obedecem.</p>
                <p className="text-sm text-foreground font-semibold">
                  Poucos aprendem a operar o sistema para transformá-lo.
                </p>
              </div>

              <p className="text-sm text-foreground italic font-medium">
                Eu trabalho com esse terceiro grupo.
              </p>
            </div>

            {/* Right Column - The Transformation */}
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm sm:text-base text-foreground font-semibold">
                  Organizações não falham por falta de tecnologia.
                </p>
                <p className="text-sm text-muted-foreground">
                  Falham por decisões ruins, medo institucional e incapacidade de lidar com a complexidade.
                </p>
              </div>

              <div className="bg-secondary p-5 space-y-4">
                <p className="text-sm text-foreground font-semibold">
                  A transformação real acontece quando:
                </p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Pessoas vêm antes de processos</li>
                  <li>Processos vêm antes da tecnologia</li>
                  <li className="text-foreground font-medium">Decisões são tomadas com clareza, não com pânico</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom - Creative Disobedience */}
          <div className="mt-10 pt-8 border-t border-foreground/10">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div className="space-y-3">
                <p className="body-md text-foreground">
                  É por isso que defendo a <span className="font-serif italic">desobediência criativa</span>:
                </p>
                <p className="text-sm text-muted-foreground">
                  não romper regras por rebeldia, mas reinterpretá-las com inteligência, técnica e coragem.
                </p>
              </div>
              <div className="bg-primary text-primary-foreground p-5 text-center">
                <p className="text-xs text-primary-foreground/60 mb-2">
                  Se você quer apenas cumprir tabela, este não é o seu lugar.
                </p>
                <p className="text-sm font-semibold">
                  Se você quer mudar o sistema sem quebrá-lo, bem-vindo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
