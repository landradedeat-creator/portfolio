# lucasandrade.space

Site pessoal de Lucas Andrade. Vite + React + TypeScript + Tailwind, publicado na Vercel (a branch `main` vai ao ar).

## Rodar localmente

```sh
npm install
npm run dev
```

## Onde mexer

| O que | Onde |
|---|---|
| **Qualquer texto ou link do site** | `src/content/site.ts` (fonte única) |
| Textos aprovados e decisões | `docs/conteudo-site.md` e `docs/PRD.md` |
| Fotos do site | `src/assets/*.webp` |
| Fotos e zip do kit para organizadores | `public/kit/` |
| Imagem de compartilhamento (WhatsApp, LinkedIn) | `public/og-image.jpg` |

## Contato

Os botões de contato abrem o formulário nativo do Notion (base **Contatos do site (lucasandrade.space)**), cujo link fica em `links.formulario` no `src/content/site.ts`. Enquanto esse campo estiver vazio, os botões abrem um e-mail para `lucasandrade@trusterai.tech` já com o assunto.

## Atualizar o kit

Troque as fotos em `public/kit/`, atualize as bios em `src/content/site.ts` e regere o zip:

```sh
# gere o bio.txt com as bios atuais e então:
cd public/kit && zip -X lucas-andrade-kit.zip bio.txt lucas-andrade-*.jpg
```
