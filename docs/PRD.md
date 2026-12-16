# PRD — Renovação do lucasandrade.space

**Repositório:** `landradedeat-creator/portfolio` (Vite + React + TypeScript + Tailwind, criado no Lovable)
**Hospedagem:** Vercel (domínio lucasandrade.space). A branch `main` vai ao ar.
**Versão:** 2.0, de 16/12/2026. Todas as decisões estão fechadas (seção 10).
**Conteúdo:** `docs/conteudo-site.md` é a fonte única de todo o texto do site.

> **Status (16/12/2026):** etapas 1 a 8 implementadas na branch `renovacao-2026`, com o build da Vercel ok.
> **Mudança:** o formulário próprio (Web3Forms) saiu. O contato agora é um formulário nativo do Notion na base "Contatos do site (lucasandrade.space)". O link desse formulário fica em `links.formulario`, no `src/content/site.ts`. Sem o link, os botões abrem um e-mail já com o assunto. As seções 5.2, 5.3 e 6.9 abaixo ficam valendo só como histórico.
> **Falta:**
> 1. Montar as perguntas do formulário no Notion e publicar.
> 2. ~~Colar o link em `links.formulario`~~ (feito: notion.site público).
> 3. Revisão visual no preview.
> 4. `npm uninstall @radix-ui/react-accordion`.
> 5. Lighthouse.
> 6. Merge na `main` com OK do Lucas.

---

## 0. Regras para o Claude Code

1. **Branch:** trabalhe só em `renovacao-2026`. Nunca faça commit, merge ou push na `main`. No fim (etapa 9), pergunte ao Lucas se pode fazer o merge.
2. **Uma etapa por vez** (seção 8). Ao terminar cada etapa, pare e entregue um relatório com:
   - os arquivos alterados;
   - os checks rodados e o resultado de cada um;
   - os prints pedidos.

   Só avance com o OK do Lucas.
3. **Leia só os arquivos citados na etapa.** Não refatore nada fora do escopo dela.
4. **Nenhuma dependência nova no `package.json`.** O Lighthouse roda via `npx`, usando o Chrome já instalado.
5. **Testes visuais:** use o navegador do Lucas (Claude in Chrome). Abra o servidor local (`npm run dev`, em `localhost:8080` ou na porta indicada) ou o preview da Vercel da branch.
6. **Texto vem só do `docs/conteudo-site.md`, copiado sem reescrever.** Se faltar algum texto, escreva `TODO:` no lugar e avise o Lucas. Não invente textos, números, prazos ou promessas.
7. **Mudança de design:** se alguma tarefa exigir mexer no que a seção 3 protege, pare e pergunte antes.
8. **Um commit por etapa,** com a mensagem `etapa N: <resumo>`. Faça push da branch depois de cada commit, para gerar o preview na Vercel.

## 1. Contexto

O site hoje é uma página de consultoria: serviços, "Agendar Conversa Estratégica", FAQ de consultoria e WhatsApp. Ele passa a ser **uma grande minibio** do Lucas, com:

- quem ele é;
- o que está construindo;
- onde ensina e dá palestras;
- tudo o que um organizador de evento precisa para divulgá-lo.

**Uso principal:** o Lucas manda o link para quem vai contratá-lo (evento, curso, palestra). A pessoa entende tudo o que ele faz, copia a bio, baixa as fotos e, se precisar, escreve pelo formulário.

## 2. Objetivos

**Objetivos**
- Recontar a história no tom atual: da trincheira, com a desobediência criativa como prática.
- Mostrar 4 projetos (Truster, MINDMAT, Inovação pelas Bordas, O Dungo e o Pai). Cada um diz o que é, para quem é, o status e como chegar até ele.
- Criar uma seção de palestras e aulas com 7 temas.
- Criar um kit para organizadores: 3 bios com botão de copiar, 3 fotos para baixar e um zip com tudo.
- Criar um formulário de contato que já vem com o assunto preenchido conforme o botão clicado. Tudo chega em `lucasandrade@trusterai.tech`.
- Corrigir links, redes e metadados.
- Separar conteúdo de layout, para que as próximas atualizações sejam só de texto.

**Fora do escopo:** redesenho, blog, CMS, analytics, versão em inglês, WhatsApp e venda de serviço. Quem quer contratar a Truster vai para trusterai.tech.

**É fracasso, mesmo funcionando:**
- mudança visual não pedida;
- tom de quem está no topo;
- bio com unidade, delegacia, operação ou nome de colega;
- link quebrado ou apontando para perfil antigo;
- formulário que perde mensagem sem avisar;
- site mais lento que hoje.

## 3. Design protegido (não muda)

- **Estilos base:** não mexa em `src/index.css` e `tailwind.config.ts`. Use só as classes existentes:
  - `container-custom`, `section-padding`, `section-padding-sm`;
  - `heading-xl`, `heading-lg`, `heading-md`, `body-md`;
  - `btn-primary`, `btn-secondary`, `divider`, `social-link`.
- **Cabeçalho de seção:** eyebrow (`text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-muted-foreground`) seguido de `h2.heading-lg`.
- **Cards:** copie o padrão do card de `Services.tsx`:
  - caixa `bg-background p-5 lg:p-6 border border-foreground/5 hover:border-foreground/15`;
  - ícone lucide dentro de `bg-primary/5`;
  - pílulas com `bg-foreground/5`.
- **Rótulos pequenos:** use o estilo dos destaques do About (`text-xs uppercase tracking-wide text-muted-foreground`).
- **Campos do formulário:** não existe um padrão de campo no site. Crie usando só tokens existentes:
  - `bg-background/5 border border-background/20 rounded-sm px-4 py-3`, texto `text-background`;
  - foco com `focus:border-background/60 outline-none`;
  - botão no estilo do botão claro do `FinalCTA` atual.
- **Animações, todas mantidas:**
  - `useScrollAnimation`, com atraso escalonado de `150 + index * 100` ms;
  - a digitação do hero;
  - o `hero-glow` e o parallax da foto do hero;
  - o tilt 3D da capa do livro;
  - o `CustomCursor`.
- **Fundos:** mantenha a alternância `bg-background` / `bg-secondary`, o `bg-primary` no Livro e o `bg-foreground` na seção de contato.
- **Temas claro e escuro:** tudo o que for novo é conferido nos dois.
- **Ícones:** só `lucide-react`.

## 4. Mapa de componentes

| Ordem | Componente | id | Fundo | O que acontece |
|---|---|---|---|---|
| — | `Navbar.tsx` | — | — | Links novos; o botão vira "Fale comigo" |
| 1 | `Hero.tsx` | `#hero` | background | Textos novos, botões novos, foto trocada |
| 2 | `Services.tsx` → **`Projects.tsx`** | `#projetos` | secondary | 4 projetos |
| 3 | `Problem.tsx` | `#manifesto` | background | Só o texto muda |
| 4 | `About.tsx` | `#sobre` | secondary | Textos, foto e redes novos |
| 5 | **`Speaking.tsx`** (novo) | `#palestras` | background | Foto, instituições e 7 temas |
| 6 | `Book.tsx` | `#livro` | primary | Texto novo |
| 7 | **`PressKit.tsx`** (novo) | `#kit` | secondary | Bios, fotos e zip |
| 8 | `FinalCTA.tsx` → **`Contact.tsx`** | `#contato` | foreground | Formulário |
| — | `Footer.tsx` | — | — | Frase e redes |
| — | ~~`ContentColumns.tsx`~~ | — | — | Sai (as fotos são reaproveitadas) |
| — | ~~`FAQ.tsx`~~ | — | — | Sai |
| — | `index.html` | — | — | Título, descrição, canonical, og:url e og:image |

Mantenha `#book` como âncora extra que aponta para `#livro` (um `<span id="book">`), para não quebrar links antigos.

**Destino das fotos** (todas já estão em `src/assets`):

| Foto atual | Tamanho | Vai para |
|---|---|---|
| `arete-reflection.jpg` (camiseta preta, fundo cinza) | 1280×1920 | **Hero**, **kit (vertical)** e **og:image** |
| `lucas-jiujitsu.jpg` (Brasileiro 2025, medalha) | 768×1024 | **Sobre** |
| `lucas-teaching.jpg` (conversa em evento) | 1086×724 | **Palestras** e **kit (em evento)** |
| `lucas-about.jpg` (mesa, sorrindo) | 1086×724 | **Kit (horizontal)** |
| `lucas-hero.jpg` | 640×539 | **Sai.** É pequena demais e fica borrada |
| `book-cover.jpg` | 986×1523 | Livro (sem mudança) |

## 5. Arquitetura

### 5.1 Conteúdo: `src/content/site.ts`
É a única fonte de textos e links. Os componentes só leem desse arquivo.

```ts
export const links = {
  instagram: "https://www.instagram.com/__l.andrade__",
  linkedin: "https://www.linkedin.com/in/lucas-da-truster",
  email: "lucasandrade@trusterai.tech",
  truster: "https://trusterai.tech",
  mindmat: "https://mindmat-site.vercel.app/",
  ipb: "https://inovacaopelasbordas.space",
  livroPdf: "https://drive.google.com/file/d/1o_KRoUimxXa_JpHo_qIAU7K8wiIqZjYR/view?usp=drive_link",
  site: "https://lucasandrade.space",
};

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

// + hero, projetos, manifesto, sobre, palestras, livro, kit, contato, rodape, seo
```

Tipos:

```ts
type Status = "ativo" | "em campo" | "em produção";
type Acao = { label: string; href: string } | { label: string; assunto: AssuntoId };
type Projeto = {
  id: AssuntoId; nome: string; tagline: string;
  oQueE: string; praQuem: string; status: Status; prova?: string;
  acoes: Acao[];           // 1 ou 2 ações: site externo e/ou formulário
};
type Tema = { titulo: string; resumo: string };
type Foto = { label: string; src: string; arquivo: string; dimensoes: string };
```

### 5.2 Contato com assunto: `src/contexts/ContactContext.tsx`
- O provider envolve a página em `Index.tsx`. Ele expõe `assunto` e `abrirContato(id: AssuntoId)`.
- `abrirContato` faz três coisas: grava o assunto, rola suavemente até `#contato` e põe o foco no campo "Nome".
- **Link direto:** ao carregar, leia `?assunto=<id>` da URL (exemplo: `lucasandrade.space/?assunto=palestras#contato`). Id inválido vira `outro`.
- Todo botão "Fale comigo", "Convidar para uma palestra" ou "Falar sobre X" usa `abrirContato`. Nenhum `mailto:` como ação principal. O e-mail aparece só como texto, como alternativa.

### 5.3 Envio do formulário: Web3Forms
- Sem backend e sem dependência nova. O envio é um `fetch` POST para `https://api.web3forms.com/submit`.
- **Chave:** vem de `import.meta.env.VITE_WEB3FORMS_KEY`. É uma chave pública por design. Fica no `.env.local` (no `.gitignore`) e nas variáveis de ambiente da Vercel, em Preview e Production.
- **Campos enviados:**
  - `access_key`;
  - `subject`: `[lucasandrade.space] {ASSUNTO} — {nome}`;
  - `from_name`: `lucasandrade.space`;
  - `name`, `email`, `assunto`, `message`;
  - `botcheck`: honeypot escondido. Se vier preenchido, não envia e simula sucesso.
- **Validação no navegador:** nome com 2 ou mais caracteres, e-mail válido e mensagem com 10 ou mais caracteres. Os erros aparecem abaixo de cada campo.
- **Estados do botão:**
  - parado;
  - "Enviando…", com o botão desabilitado, o que evita envio duplo;
  - sucesso: troca o formulário pela mensagem de sucesso e um botão "Enviar outra mensagem";
  - erro: mostra a mensagem de erro com o e-mail escrito, **sem apagar o que a pessoa digitou**.
- **Sem a chave:** se `VITE_WEB3FORMS_KEY` não existir, o formulário mostra o estado de erro em vez de quebrar a página. Registre um aviso no console em dev.

### 5.4 Link direto para seções
- Em `Index.tsx`, depois de montar a página, se houver `location.hash`, role até o elemento.
- Todas as seções com id recebem `scroll-margin-top: 4rem`, a altura da navbar.
- Faça isso via classe utilitária no próprio JSX (`scroll-mt-16`), sem tocar no `index.css`.

## 6. Especificação por seção

Todos os textos estão no `docs/conteudo-site.md`.

**6.1 Navbar**
- Links: Projetos · Manifesto · Sobre · Palestras · Livro · Para organizadores.
- O botão do topo, também no menu mobile, vira "Fale comigo" com o ícone `Mail` e chama `abrirContato("outro")`.

**6.2 Hero**
- Foto: troque para `arete-reflection`, mantendo `aspect-[4/5] lg:aspect-[3/4]`, o parallax e o glow.
- Botão primário: "Me acompanhe no Instagram" (`Instagram`).
- Botão secundário: "Baixar Desobediência Criativa" (`Download`).

**6.3 Projetos** (`Projects.tsx`)
- Grade `md:grid-cols-2` com 4 cards.
- Conteúdo de cada card:
  - ícone e nome em `font-serif`;
  - tagline em itálico;
  - pílula de status com um ponto `bg-primary`;
  - rótulos "O que é" e "Pra quem";
  - `prova` opcional;
  - de 1 a 2 ações no rodapé do card.
- Ações:
  - **link externo:** link de texto com `ArrowUpRight`, `target="_blank"` e `rel="noopener noreferrer"`;
  - **assunto:** link de texto com `Mail` que chama `abrirContato`.
- Ícones sugeridos: Truster `Cpu`, MINDMAT `Shield`, IPB `GitBranch`, Dungo `BookOpen`.

**6.4 Manifesto** (`Problem.tsx`): o layout fica idêntico e só os textos mudam.

**6.5 Sobre** (`About.tsx`)
- Foto `lucas-jiujitsu`.
- Os 3 destaques, os parágrafos, o box e as pílulas vêm do conteúdo.
- Redes: só Instagram e LinkedIn. Remova o `ThreadsIcon`.

**6.6 Palestras** (`Speaking.tsx`)
- Grade `lg:grid-cols-5`, no mesmo padrão do About:
  - foto `lucas-teaching` em `lg:col-span-2`, com aspecto 4/3;
  - texto em `lg:col-span-3`, com a linha de instituições e o botão "Convidar para uma palestra", que chama `abrirContato("palestras")`.
- Abaixo da grade, os 7 temas em `sm:grid-cols-2 lg:grid-cols-3`, em cards simples com título e resumo.
- Link de texto para `#kit`.

**6.7 Livro** (`Book.tsx`): só o texto muda. O link do Drive continua.

**6.8 Kit para organizadores** (`PressKit.tsx`)
- **Bios:** 3 blocos (curta, média e "para anunciar no palco"). Cada um tem o texto visível e um botão "Copiar".
  - Use `navigator.clipboard.writeText`.
  - Depois de copiar, o botão mostra "Copiado" com `Check` por 2 s, com `aria-live="polite"`.
  - Se a cópia falhar, selecione o texto do bloco e mostre "Selecione e copie (Ctrl+C)".
- **Fotos:** 3 miniaturas (vertical, horizontal e em evento), cada uma com um botão "Baixar".
  - O link aponta para `/kit/<arquivo>.jpg` com o atributo `download`.
  - Mostre as dimensões, por exemplo "1280×1920".
- **Baixar tudo:** `/kit/lucas-andrade-kit.zip`, com as 3 fotos e um `bio.txt` que traz as 3 bios.
- **Rodapé do kit:**
  - "Marque @__l.andrade__";
  - link "Temas de palestra" para `#palestras`;
  - botão "Precisa de outra coisa?", que chama `abrirContato("kit")`.
- **Arquivos do kit:**
  - copie os originais de `src/assets` para `public/kit/`, sem recomprimir, com os nomes `lucas-andrade-vertical.jpg`, `lucas-andrade-horizontal.jpg` e `lucas-andrade-evento.jpg`;
  - gere o zip com `zip` no terminal e faça commit dele.

**6.9 Contato** (`Contact.tsx`, substitui o `FinalCTA`)
- Mantém o fundo `bg-foreground text-background` e o cabeçalho centralizado.
- Campos:
  - **Assunto:** `<select>` com `ASSUNTOS`, preenchido pelo contexto e editável;
  - **Nome**, **E-mail** e **Mensagem** (textarea com 5 linhas);
  - honeypot escondido.
- Abaixo do formulário:
  - o aviso de privacidade;
  - a alternativa "Prefere e-mail direto?", com o endereço como texto selecionável e um `mailto:` simples;
  - o link do Instagram.
- `label` visível em todo campo. Nada de placeholder no lugar de label.

**6.10 Rodapé:** "© {ano} Lucas Andrade", a frase do conteúdo e os ícones do Instagram e do LinkedIn.

**6.11 `index.html`**
- `title` e `description` vêm do conteúdo.
- `canonical` e `og:url` → `https://lucasandrade.space`. Hoje estão errados, como `lucasandrade.com.br`.
- `og:image` e `twitter:image` → `https://lucasandrade.space/og-image.jpg`.
- Mantenha `lang="pt-BR"`.

## 7. Correções técnicas incluídas

1. Corrigir o canonical e o og:url, que hoje apontam para o domínio errado.
2. Criar o `og:image`. Hoje o link compartilhado sai sem imagem. O arquivo de 1200×630 é fornecido pronto em `docs/og-image.jpg`; copie para `public/og-image.jpg`.
3. Trocar a foto do hero, que tem 640 px e fica borrada.
4. Otimizar as imagens de `src/assets`:
   - converter para WebP, com largura máxima de 1600 px e qualidade 80;
   - declarar `width` e `height`;
   - usar `loading="lazy"` abaixo da dobra, e `eager` no hero.
   - Se não houver ferramenta de conversão instalada (`cwebp` ou `sharp` global), use `npx @squoosh/cli` ou deixe em JPEG redimensionado e registre isso no relatório.
5. Corrigir o `useTypewriter`: o intervalo não é limpo ao desmontar, porque o `return` dentro do `setTimeout` é ignorado. Guarde o id do intervalo numa ref e limpe-o no cleanup.
6. Respeitar `prefers-reduced-motion`: sem digitação (o texto aparece inteiro) e sem parallax.
7. Remover o `vitest.config.ts`. Ele aponta para um `src/test/setup.ts` que não existe, e o vitest nem está instalado.
8. Remover o que ficar sem uso:
   - `Services.tsx`, `ContentColumns.tsx`, `FAQ.tsx` e `FinalCTA.tsx`;
   - `ui/accordion.tsx` e a dependência `@radix-ui/react-accordion`;
   - `lucas-hero.jpg`;
   - o `ThreadsIcon`.
9. Trocar o README do Lovable por um README curto: como rodar, onde editar textos (`src/content/site.ts`) e onde fica a chave do formulário.

## 8. Etapas e checks

Toda etapa termina com: `npm run build` sem erro, `npm run lint` sem erro novo, commit, push e relatório.

**Etapa 0 — Linha de base** (sem mudar código)
- Crie a branch `renovacao-2026`, rode `npm install` e `npm run build`. Anote o tamanho total do `dist/` e os 5 maiores arquivos.
- Rode `npm run dev` e, no navegador, tire prints da página inteira em 1440 px e 390 px, nos temas claro e escuro. Guarde em `docs/prints/antes/`.
- Rode `npx lighthouse http://localhost:<porta> --preset=desktop` e repita em modo mobile. Anote Performance, Acessibilidade e SEO.
- ✅ Build passa ✅ 4 prints ✅ notas anotadas

**Etapa 1 — Separar conteúdo do layout, sem mudança visível**
- Crie `src/content/site.ts` com os **textos atuais**. Os componentes passam a ler dele.
- ✅ Prints novos sem diferença perceptível em relação aos da etapa 0.
- ✅ Nenhuma frase longa fixa no JSX.

**Etapa 2 — Contexto de contato e formulário** (`Contact.tsx`, `ContactContext.tsx`)
- O formulário vem antes dos textos porque todos os botões das etapas seguintes dependem dele.
- ✅ Com a chave real no `.env.local`: envie 1 mensagem de teste com o assunto "Outro assunto" e peça ao Lucas para confirmar que chegou.
- ✅ Sem a chave: a página não quebra e mostra o erro.
- ✅ Validação: campos vazios ou e-mail inválido mostram o erro e não enviam.
- ✅ Duplo clique no botão gera um único envio.
- ✅ Com o honeypot preenchido, nada é enviado.
- ✅ `/?assunto=palestras#contato` abre no formulário com "Palestras e aulas" já selecionado.

**Etapa 3 — Textos, links e fotos nas seções existentes**
- Navbar, Hero, Manifesto, Sobre, Livro, Rodapé e `index.html`, com a troca de fotos da seção 4.
- ✅ `grep -rn "lucas_andrade.lgpd\|49663a205\|wa.me\|lucasandrade.com.br\|Conversa Estratégica\|threads" src index.html` não retorna nada.
- ✅ Abra cada link externo no navegador e registre que todos carregam.

**Etapa 4 — Projetos**
- ✅ Os 4 cards aparecem em 1440 e 390 px, nos temas claro e escuro.
- ✅ Cada "Falar sobre…" abre o formulário com o assunto certo, conferido nos 4.
- ✅ Os links externos abrem em nova aba.

**Etapa 5 — Palestras**
- ✅ Os 7 temas aparecem.
- ✅ O botão abre o formulário com "Palestras e aulas".
- ✅ A grade não quebra em 390 px.

**Etapa 6 — Kit**
- ✅ As 3 cópias funcionam. Cole o texto num campo para conferir.
- ✅ Os 3 downloads baixam o arquivo, em vez de abri-lo.
- ✅ O zip abre e contém 3 fotos mais o `bio.txt`.
- ✅ `/#kit` carrega já posicionado no kit.

**Etapa 7 — Limpeza** (itens 7, 8 e 9 da seção 7)
- ✅ Nenhum import órfão. O build passa.
- ✅ `grep -rn "accordion\|ContentColumns\|FAQ\|FinalCTA\|Services" src` não retorna nada.

**Etapa 8 — Desempenho e acabamento** (itens 2 a 6 da seção 7)
- ✅ Lighthouse mobile: Performance ≥ 90, Acessibilidade ≥ 95, SEO ≥ 95. Registre antes e depois.
- ✅ O `dist/` fica menor que o da etapa 0.
- ✅ Com "reduzir movimento" ativado no sistema, não há digitação nem parallax.

**Etapa 9 — Revisão final no preview da Vercel**
- Abra o preview da branch na Vercel e confira com a chave configurada lá:
  - percorra o checklist da seção 9;
  - envie 1 mensagem real pelo formulário;
  - tire prints finais em `docs/prints/depois/`.
- Pergunte ao Lucas: **"Posso fazer o merge da `renovacao-2026` na `main`? Ao fazer isso o site novo vai ao ar."** Faça o merge só depois do sim.
- Depois do merge, abra lucasandrade.space e confira o hero, o formulário e o kit.

## 9. Checklist final

- [ ] O visual bate com o atual: mesmas fontes, cores, espaçamentos e animações.
- [ ] O grep da etapa 3 não retorna nada e todos os links externos carregam.
- [ ] 4 projetos com o que é, para quem é, status e ação; todos os assuntos do formulário conferidos.
- [ ] 7 temas de palestra e o botão de convite funcionando.
- [ ] Kit: 3 bios copiam, 3 fotos baixam, o zip abre e `/#kit` funciona.
- [ ] Formulário: mensagem de teste recebida, erro sem perder o texto, sem envio duplo e honeypot funcionando.
- [ ] A bio não cita unidade, delegacia, operação ou colega, e os números não aparecem ligados a uma instituição.
- [ ] Temas claro e escuro conferidos em 1440 e 390 px.
- [ ] Lighthouse mobile dentro das metas e site mais leve que antes.
- [ ] Link compartilhado no WhatsApp mostra imagem, título e descrição.
- [ ] Todo texto vem de `src/content/site.ts`.

## 10. Decisões fechadas

| Tema | Decisão |
|---|---|
| Hospedagem | Vercel. Branch `renovacao-2026`. O merge na `main` só acontece com OK explícito do Lucas. |
| Testes | No navegador do Lucas (Claude in Chrome) e Lighthouse via `npx`. |
| WhatsApp | Sai do site todo. |
| Threads | Sai. |
| Seção Conteúdo | Sai. As fotos são reaproveitadas (seção 4). |
| FAQ | Sai. |
| Contato | Formulário com assunto conforme a origem → `lucasandrade@trusterai.tech`, via Web3Forms. |
| Fotos | As atuais, redistribuídas. A do hero atual sai por ser pequena. |
| MINDMAT | `https://mindmat-site.vercel.app/` (site ainda em ajustes, mas já pode receber o link). |
| O Dungo e o Pai | Sem coautoria. O card tem só a ação do formulário. |
| Livro | Desobediência Criativa, 2023, "meu primeiro livro". O download continua pelo Drive. |
| Polícia na bio | "Oficial de Polícia Civil do RJ há mais de 10 anos e encarregado de dados da Secretaria de Polícia Civil". Números sem citar instituição. |
| Instituições de ensino | FEMPERJ, EMERJ, ESISPERJ e ACADEPOL. |
| Temas | IA na prática · Proteção de dados e IA · LGPD na segurança pública e na persecução penal · LGPD e transparência no setor público · Cultura de segurança: da política ao comportamento · Prevenção à fraude · Desobediência criativa |

## 11. O que o Lucas faz (fora do código)

1. **Antes da etapa 2:** criar a chave em web3forms.com.
   - Informe `lucasandrade@trusterai.tech` e a chave chega por e-mail.
   - Coloque a chave no `.env.local` como `VITE_WEB3FORMS_KEY=...`.
   - Cadastre a mesma variável na Vercel (Settings → Environment Variables, em Preview e Production).
2. **Antes da etapa 9:** confirmar que o preview da branch abre. Se a Vercel pedir login para ver previews (Deployment Protection), o teste é feito logado no navegador.
3. **Na etapa 9:** responder se o merge pode acontecer.
