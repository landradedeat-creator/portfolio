/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Chave pública do Web3Forms (formulário de contato). Configurar no .env.local e na Vercel. */
  readonly VITE_WEB3FORMS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
