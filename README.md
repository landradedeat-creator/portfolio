# lucasandrade.space

Site pessoal de Lucas Andrade. Vite + React + TypeScript + Tailwind, publicado na Vercel (a branch `main` vai ao ar).

## Rodar localmente

```sh
npm install
cp .env.example .env.local   # e preencha a chave do formulário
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

## Formulário de contato

Envia pelo [Web3Forms](https://web3forms.com) para `lucasandrade@trusterai.tech`. Precisa da variável `VITE_WEB3FORMS_KEY` no `.env.local` e na Vercel. Sem ela o formulário mostra o e-mail como alternativa.

Link direto com assunto: `lucasandrade.space/?assunto=palestras#contato` (assuntos: `palestras`, `truster`, `mindmat`, `ipb`, `dungo`, `kit`, `outro`).

## Atualizar o kit

Troque as fotos em `public/kit/`, atualize as bios em `src/content/site.ts` e regere o zip:

```sh
cd public/kit && zip -X lucas-andrade-kit.zip bio.txt lucas-andrade-*.jpg
```
