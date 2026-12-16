import { createContext, useCallback, useContext, type ReactNode } from "react";
import { contatoHref, type AssuntoId } from "@/content/site";

type ContactContextValue = {
  /** Abre o formulário do Notion (ou, sem ele, um e-mail já com o assunto) em nova aba. */
  abrirContato: (id?: AssuntoId) => void;
};

const ContactContext = createContext<ContactContextValue | null>(null);

export const ContactProvider = ({ children }: { children: ReactNode }) => {
  const abrirContato = useCallback((id: AssuntoId = "outro") => {
    const href = contatoHref(id);
    if (href.startsWith("mailto:")) {
      window.location.href = href;
    } else {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  }, []);

  return <ContactContext.Provider value={{ abrirContato }}>{children}</ContactContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useContact = () => {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact precisa estar dentro de <ContactProvider>");
  return ctx;
};
