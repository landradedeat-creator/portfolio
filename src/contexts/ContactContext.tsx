import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { isAssuntoId, type AssuntoId } from "@/content/site";

type ContactContextValue = {
  assunto: AssuntoId;
  setAssunto: (id: AssuntoId) => void;
  abrirContato: (id: AssuntoId) => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

const assuntoInicial = (): AssuntoId => {
  if (typeof window === "undefined") return "outro";
  const param = new URLSearchParams(window.location.search).get("assunto");
  return isAssuntoId(param) ? param : "outro";
};

export const ContactProvider = ({ children }: { children: ReactNode }) => {
  const [assunto, setAssunto] = useState<AssuntoId>(assuntoInicial);

  const abrirContato = useCallback((id: AssuntoId) => {
    setAssunto(id);
    const section = document.getElementById("contato");
    if (!section) return;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduzir ? "auto" : "smooth" });
    // Foca o primeiro campo depois da rolagem, sem pular a página de novo
    window.setTimeout(
      () => document.getElementById("contato-nome")?.focus({ preventScroll: true }),
      reduzir ? 0 : 600
    );
  }, []);

  return (
    <ContactContext.Provider value={{ assunto, setAssunto, abrirContato }}>
      {children}
    </ContactContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useContact = () => {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact precisa estar dentro de <ContactProvider>");
  return ctx;
};
