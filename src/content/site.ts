/**
 * Fonte única de textos e links do site.
 * Para mudar qualquer texto, edite este arquivo — os componentes só leem daqui.
 * Origem e aprovação dos textos: docs/conteudo-site.md
 */

export const links = {
  instagram: "https://www.instagram.com/__l.andrade__",
  linkedin: "https://www.linkedin.com/in/lucas-da-truster",
  email: "lucasandrade@trusterai.tech",
  truster: "https://trusterai.tech",
  mindmat: "https://mindmat-site.vercel.app/",
  ipb: "https://inovacaopelasbordas.space",
  livroPdf:
    "https://drive.google.com/file/d/1o_KRoUimxXa_JpHo_qIAU7K8wiIqZjYR/view?usp=drive_link",
  site: "https://lucasandrade.space",
  /** Link público do formulário do Notion ("Contatos do site"). Enquanto vazio, os botões abrem um e-mail com o assunto preenchido. */
  formulario: "https://wirehaired-emperor-a12.notion.site/4381eab58b9481d8a5a4c68dc61857cd?pvs=105",
};

export const instagramHandle = "@__l.andrade__";

export const ASSUNTOS = {
  palestras: "Palestras e aulas",
  truster: "Truster",
  mindmat: "MINDMAT",
  ipb: "Inovação pelas Bordas",
  dungo: "O Dungo e o Pai",
  kit: "Material para evento",
  outro: "Outro assunto",
} as const;

export type AssuntoId = keyof typeof ASSUNTOS;

export const isAssuntoId = (value: string | null): value is AssuntoId =>
  !!value && Object.prototype.hasOwnProperty.call(ASSUNTOS, value);

/** Para onde vai cada botão de contato: o formulário do Notion ou, sem ele, um e-mail com o assunto. */
export const contatoHref = (id: AssuntoId = "outro") =>
  links.formulario ||
  `mailto:${links.email}?subject=${encodeURIComponent(`[lucasandrade.space] ${ASSUNTOS[id]}`)}`;

/* ─── Navegação ─── */

export const nav = {
  links: [
    { label: "Projetos", href: "#projetos" },
    { label: "Manifesto", href: "#manifesto" },
    { label: "Sobre", href: "#sobre" },
    { label: "Palestras", href: "#palestras" },
    { label: "Livro", href: "#livro" },
    { label: "Para organizadores", href: "#kit" },
  ],
  cta: "Fale comigo",
};

/* ─── Hero ─── */

export const hero = {
  eyebrow: "Lucas Andrade",
  typewriter: "Desobediência criativa, com método.",
  lead:
    "Policial há mais de 10 anos, professor de proteção de dados, fundador da Truster e da MINDMAT, e pai. Uso tecnologia, educação e jiu-jitsu para a mesma coisa: construir o que me disseram que não dava.",
  destaque:
    "Não espero o sistema mudar para começar. Começo por dentro, pelo problema que está na minha frente.",
  italico:
    "Aqui você encontra o que estou construindo, onde eu ensino e tudo o que precisa para me levar ao seu evento.",
  ctaPrimario: "Me acompanhe no Instagram",
  ctaSecundario: "Baixar Desobediência Criativa",
  fotoAlt: "Lucas Andrade",
};

/* ─── Projetos ─── */

export type Status = "ativo" | "em campo" | "em produção";

export type Acao =
  | { label: string; href: string }
  | { label: string; assunto: AssuntoId };

export type Projeto = {
  id: AssuntoId;
  nome: string;
  tagline: string;
  oQueE: string;
  praQuem: string;
  status: Status;
  prova?: string;
  acoes: Acao[];
};

export const projetosSecao = {
  eyebrow: "Projetos",
  titulo: "O que estou construindo",
  rotuloOQueE: "O que é",
  rotuloPraQuem: "Pra quem",
};

export const projetos: Projeto[] = [
  {
    id: "truster",
    nome: "Truster",
    tagline: "Pessoas, processos e tecnologia. Nessa ordem.",
    oQueE:
      "Consultoria de tecnologia que ajuda donos de empresa a decidir e implementar automação e IA. Começa por um diagnóstico e constrói a solução na estrutura que a empresa já tem.",
    praQuem: "Donos e gestores de pequenas e médias empresas.",
    status: "ativo",
    acoes: [
      { label: "Conhecer a Truster", href: links.truster },
      { label: "Falar sobre a Truster", assunto: "truster" },
    ],
  },
  {
    id: "mindmat",
    nome: "MINDMAT",
    tagline: "Forjando virtudes através do tatame.",
    oQueE:
      "Jiu-jitsu com método nas escolas e para as escolas, para alunos de 6 a 17 anos, com professores capacitados pela MINDMAT. O tatame como lugar de formar caráter, foco e controle emocional.",
    praQuem: "Escolas: direção e coordenação.",
    status: "em campo",
    prova: "Em funcionamento no Colégio QI.",
    acoes: [
      { label: "Conhecer a MINDMAT", href: links.mindmat },
      { label: "Levar para a minha escola", assunto: "mindmat" },
    ],
  },
  {
    id: "ipb",
    nome: "Inovação pelas Bordas",
    tagline: "Proibir não elimina o risco. Só tira o risco de vista.",
    oQueE:
      "Modelo aberto (CC BY 4.0) para trazer para a luz a tecnologia e a IA que servidores já usam por conta própria, com regras claras para inovar com segurança no setor público.",
    praQuem: "Gestores e servidores públicos.",
    status: "ativo",
    acoes: [
      { label: "Ler o modelo", href: links.ipb },
      { label: "Falar sobre o IPB", assunto: "ipb" },
    ],
  },
  {
    id: "dungo",
    nome: "O Dungo e o Pai",
    tagline: "Uma série de livros infantis para crescer por dentro.",
    oQueE:
      "Um pai presente e um filho curioso aprendendo o mundo nas aventuras do dia a dia.",
    praQuem: "Pais e filhos.",
    status: "em produção",
    acoes: [{ label: "Quero saber do lançamento", assunto: "dungo" }],
  },
];

/* ─── Manifesto ─── */

export const manifesto = {
  eyebrow: "Manifesto",
  titulo: "“Não dá” quase sempre quer dizer “ninguém tentou ainda”.",
  subtitulo: "E quem tenta descobre o preço. Eu decidi pagar.",
  lista: [
    "Já ouvi que policial não dá aula em pós-graduação.",
    "Que tira não empreende.",
  ],
  listaDestaque: "Cada “não dá” virou uma pergunta: o que exatamente impede?",
  italico: "É dessa pergunta que eu trabalho.",
  direitaTitulo: "Tecnologia não resolve problema mal entendido.",
  direitaTexto:
    "Antes da ferramenta vem a pessoa. Depois, o processo. Pular essa ordem é o jeito mais caro de errar.",
  boxTitulo: "O que eu sigo:",
  boxLista: ["Pessoas antes de processos", "Processos antes da tecnologia"],
  boxDestaque: "Decidir com clareza, não com pânico",
  faixaAntes: "Por isso falo em",
  faixaTermo: "desobediência criativa",
  faixaComplemento:
    "não é quebrar regra por rebeldia. É recusar o “sempre foi assim” e pagar o preço de reconstruir, sem pisar em ninguém.",
  boxEscuroPequeno: "Não tenho a vida resolvida. Estou construindo.",
  boxEscuroForte: "Se você também está, seja bem-vindo.",
};

/* ─── Sobre ─── */

export const sobre = {
  eyebrow: "Sobre",
  titulo: "Sou Lucas Andrade.",
  destaques: [
    { rotulo: "Hoje", valor: "Policial, professor e fundador" },
    { rotulo: "Formação", valor: "Direito e LL.M. em Inovação e Tecnologia (FGV Rio)" },
    { rotulo: "No tatame", valor: "Bicampeão brasileiro de jiu-jitsu (Master)" },
  ],
  paragrafos: [
    {
      destaque: true,
      texto:
        "Sou Policial Civil há mais de 10 anos, Jaguar 442 pela CORE/RJ, e encarregado de proteção de dados pessoais na SEPOL/RJ.",
    },
    {
      destaque: false,
      texto:
        "Criei do zero uma área de proteção de dados onde não existia nenhuma, sem padrinho político. O índice de maturidade saiu de 11% e chegou a 52%, e mais de 1.000 pessoas passaram pelos treinamentos.",
    },
    {
      destaque: false,
      texto:
        "Dou aula de proteção de dados, segurança pública e inteligência em pós-graduações e escolas de formação. Fundei a Truster, criei a MINDMAT e escrevi um livro sobre inovar onde dizem que não dá.",
    },
    {
      destaque: true,
      texto: "Mas a ordem de prioridade é outra: antes de tudo, sou pai e marido.",
    },
  ],
  box:
    "Sempre gostei de muitas coisas ao mesmo tempo. Demorei para entender que estava tudo bem. Hoje o que faço é escolher, a cada fase da vida, onde colocar o meu tempo.",
  pilulasRotulo: "Os assuntos em que eu vivo:",
  pilulas: ["IA e tecnologia", "Proteção de dados", "Educação", "Jiu-jitsu", "Empreender"],
  linhaFinal: "O convite não é para concordar comigo.",
  linhaFinalDestaque: "É para construir junto.",
  fotoAlt: "Lucas Andrade com a medalha do Campeonato Brasileiro de Jiu-Jitsu",
};

/* ─── Palestras e aulas ─── */

export type Tema = { titulo: string; resumo: string };

export const palestras = {
  eyebrow: "Palestras e aulas",
  titulo: "Onde eu ensino e falo",
  texto:
    "Sou professor na pós-graduação em Direito Digital da FEMPERJ e dou aulas na EMERJ, na ESISPERJ e na ACADEPOL. Em palestras, levo para empresas e instituições o que aprendo na prática: sem jargão, com exemplos reais e alguma coisa para fazer na segunda-feira.",
  cta: "Convidar para uma palestra",
  linkKit: "É organizador? Bio, fotos e temas aqui",
  fotoAlt: "Lucas Andrade conversando com participantes em um evento",
  temasRotulo: "Temas",
  temas: [
    {
      titulo: "IA na prática",
      resumo:
        "O que a inteligência artificial já resolve hoje numa rotina de trabalho real, com exemplos ao vivo e sem promessa milagrosa.",
    },
    {
      titulo: "Proteção de dados e IA",
      resumo:
        "Como usar IA sem expor dados pessoais nem a própria organização, e o que muda quando a ferramenta aprende com o que você entrega a ela.",
    },
    {
      titulo: "LGPD na segurança pública e na persecução penal",
      resumo:
        "Onde a proteção de dados encontra a investigação: limites, compartilhamento de informações e prova digital.",
    },
    {
      titulo: "LGPD e transparência no setor público",
      resumo:
        "Como cumprir a Lei de Acesso à Informação sem transformar transparência em exposição de pessoas.",
    },
    {
      titulo: "Cultura de segurança: da política ao comportamento",
      resumo:
        "Por que a política no papel não muda nada sozinha, e o que faz as pessoas mudarem de fato o jeito de trabalhar.",
    },
    {
      titulo: "Prevenção à fraude",
      resumo:
        "Os golpes mais comuns contra empresas e pessoas, como funcionam e o que dá para fazer já na segunda-feira.",
    },
    {
      titulo: "Desobediência criativa",
      resumo:
        "Como inovar dentro de estruturas rígidas sem pedir licença para pensar e sem quebrar o que funciona.",
    },
  ] as Tema[],
};

/* ─── Livro ─── */

export const livro = {
  eyebrow: "Livro",
  titulo: "Pensar é um ato de coragem.",
  tituloObra: "Desobediência Criativa",
  texto1Depois:
    " é meu primeiro livro, escrito em 2023. Fala de pensar criticamente dentro das regras e de encontrar espaço para inovar onde dizem que não tem.",
  texto2: "O PDF é gratuito. Se ele te fizer pensar, já valeu.",
  cta: "Baixar PDF gratuito",
  capaAlt: "Capa do livro Desobediência Criativa, de Lucas Andrade",
};

/* ─── Kit para organizadores ─── */

export type Bio = { id: string; titulo: string; uso: string; texto: string };
export type FotoKit = {
  label: string;
  arquivo: string;
  dimensoes: string;
  alt: string;
};

const bioCurta =
  "Lucas Andrade é pai e marido. Policial Civil, Jaguar 442 pela CORE/RJ, e encarregado de proteção de dados pessoais na SEPOL/RJ. Master of Laws em Direito, Inovação e Tecnologia pela FGV, professor, palestrante e bicampeão brasileiro de jiu-jitsu.";

const bioMedia =
  "Lucas Andrade é pai e marido. Policial Civil, Jaguar 442 pela CORE/RJ, é encarregado de proteção de dados pessoais na SEPOL/RJ e Master of Laws em Direito, Inovação e Tecnologia pela FGV. É colaborador externo da Comissão de Proteção de Dados Pessoais da OAB-RJ/Barra da Tijuca e coordenador pedagógico do Conexões Seguras. Professor e palestrante, leva para empresas e instituições o que aprende na prática. No tatame, é bicampeão brasileiro de jiu-jitsu.";

const bioPalco =
  "Nosso próximo convidado é pai e marido. É Policial Civil, Jaguar 442 pela CORE do Rio de Janeiro, e encarregado de proteção de dados da Secretaria de Polícia Civil. Master of Laws pela FGV, coordena o Conexões Seguras e é bicampeão brasileiro de jiu-jitsu. Com vocês, Lucas Andrade.";

const bioLista = [
  "Pai e marido",
  "Policial Civil, Jaguar 442 pela CORE/RJ",
  "Bicampeão brasileiro de jiu-jitsu",
  "Master of Laws em Direito, Inovação e Tecnologia pela FGV",
  "Encarregado de proteção de dados pessoais na SEPOL/RJ",
  "Colaborador externo da Comissão de Proteção de Dados Pessoais da OAB-RJ/Barra da Tijuca",
  "Coordenador pedagógico do Conexões Seguras",
  "Professor e palestrante",
].join("\n");

export const kit = {
  eyebrow: "Para organizadores",
  titulo: "Vai me receber no seu evento?",
  texto:
    "Bio, fotos e temas prontos para usar na divulgação. Copie, baixe e, se faltar alguma coisa, é só me chamar.",
  bios: [
    { id: "curta", titulo: "Bio curta", uso: "Para card de evento", texto: bioCurta },
    { id: "media", titulo: "Bio média", uso: "Para programa ou site do evento", texto: bioMedia },
    { id: "palco", titulo: "Para anunciar no palco", uso: "Para ler em voz alta", texto: bioPalco },
    { id: "lista", titulo: "Formato lista", uso: "Para slide ou card de palestrante", texto: bioLista },
  ] as Bio[],
  fotosRotulo: "Fotos",
  fotos: [
    {
      label: "Retrato vertical",
      arquivo: "/kit/lucas-andrade-vertical.jpg",
      dimensoes: "1280×1920",
      alt: "Retrato vertical de Lucas Andrade",
    },
    {
      label: "Retrato horizontal",
      arquivo: "/kit/lucas-andrade-horizontal.jpg",
      dimensoes: "1086×724",
      alt: "Retrato horizontal de Lucas Andrade",
    },
    {
      label: "Em evento",
      arquivo: "/kit/lucas-andrade-evento.jpg",
      dimensoes: "1086×724",
      alt: "Lucas Andrade em um evento",
    },
  ] as FotoKit[],
  zip: "/kit/lucas-andrade-kit.zip",
  botoes: {
    copiar: "Copiar",
    copiado: "Copiado",
    copiarFalhou: "Selecione e copie (Ctrl+C)",
    baixar: "Baixar",
    baixarTudo: "Baixar tudo (.zip)",
  },
  marque: "Marque",
  marqueDepois: "nas divulgações",
  linkTemas: "Temas de palestra",
  outraCoisa: "Precisa de outra coisa?",
};

/* ─── Contato ─── */

export const contato = {
  eyebrow: "Contato",
  titulo: "Vamos conversar.",
  texto:
    "Me conta o que você precisa: palestra, aula, um dos projetos ou outro assunto. Quem lê e responde sou eu.",
  botao: "Abrir formulário",
  privacidade: "Seus dados servem só para eu te responder. Não entram em lista nenhuma.",
  alternativaEmail: "Prefere e-mail direto?",
  alternativaInstagram: "Ou me acompanhe no Instagram",
};

/* ─── Rodapé e SEO ─── */

export const rodape = {
  frase: "Desobediência criativa, com método.",
  fotoCredito: { label: "Foto: @israwfotografia", href: "https://www.instagram.com/israwfotografia" },
};
