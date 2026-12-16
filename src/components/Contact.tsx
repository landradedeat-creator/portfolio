import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, Instagram, CheckCircle2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useContact } from "@/contexts/ContactContext";
import { ASSUNTOS, contato, links, isAssuntoId, type AssuntoId } from "@/content/site";

type Status = "idle" | "enviando" | "sucesso" | "erro";
type Campos = { nome: string; email: string; mensagem: string };
type Erros = Partial<Record<keyof Campos, string>>;

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validar = (c: Campos): Erros => {
  const e: Erros = {};
  if (c.nome.trim().length < 2) e.nome = contato.erros.nome;
  if (!EMAIL_RE.test(c.email.trim())) e.email = contato.erros.email;
  if (c.mensagem.trim().length < 10) e.mensagem = contato.erros.mensagem;
  return e;
};

const campoClasse =
  "w-full bg-background/5 border border-background/20 rounded-sm px-4 py-3 text-sm sm:text-base text-background placeholder:text-background/40 focus:border-background/60 outline-none transition-colors";
const rotuloClasse = "block text-xs uppercase tracking-wide text-background/60 mb-2";
const erroClasse = "mt-1.5 text-xs text-background/80";

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { assunto, setAssunto } = useContact();
  const [campos, setCampos] = useState<Campos>({ nome: "", email: "", mensagem: "" });
  const [erros, setErros] = useState<Erros>({});
  const [status, setStatus] = useState<Status>("idle");
  const [botcheck, setBotcheck] = useState(false);
  const enviandoRef = useRef(false);

  // Se a pessoa clicar em outro "Falar sobre…" depois de enviar, o formulário volta
  useEffect(() => {
    setStatus((s) => (s === "sucesso" ? "idle" : s));
  }, [assunto]);

  const atualizar = (campo: keyof Campos, valor: string) => {
    setCampos((c) => ({ ...c, [campo]: valor }));
    if (erros[campo]) setErros((e) => ({ ...e, [campo]: undefined }));
  };

  const enviar = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (enviandoRef.current) return; // evita envio duplo

    const e = validar(campos);
    setErros(e);
    if (Object.keys(e).length > 0) {
      const primeiro = Object.keys(e)[0];
      document.getElementById(`contato-${primeiro}`)?.focus();
      return;
    }

    // Honeypot preenchido: finge sucesso e não envia
    if (botcheck) {
      setStatus("sucesso");
      return;
    }

    if (!WEB3FORMS_KEY) {
      if (import.meta.env.DEV) {
        console.warn("VITE_WEB3FORMS_KEY não configurada — o formulário não consegue enviar.");
      }
      setStatus("erro");
      return;
    }

    enviandoRef.current = true;
    setStatus("enviando");
    const nomeAssunto = ASSUNTOS[assunto];

    try {
      const resposta = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[lucasandrade.space] ${nomeAssunto} — ${campos.nome.trim()}`,
          from_name: "lucasandrade.space",
          name: campos.nome.trim(),
          email: campos.email.trim(),
          replyto: campos.email.trim(),
          assunto: nomeAssunto,
          message: campos.mensagem.trim(),
        }),
      });
      const dados = await resposta.json().catch(() => ({}));
      if (resposta.ok && dados.success !== false) {
        setStatus("sucesso");
        setCampos({ nome: "", email: "", mensagem: "" });
      } else {
        setStatus("erro");
      }
    } catch {
      setStatus("erro");
    } finally {
      enviandoRef.current = false;
    }
  };

  const enviando = status === "enviando";

  return (
    <section
      ref={ref}
      id="contato"
      className="section-padding bg-foreground text-background scroll-mt-16"
    >
      <div className="container-custom">
        <div className="max-w-2xl mx-auto">
          <div
            className={`text-center mb-10 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-background/50 mb-3">
              {contato.eyebrow}
            </p>
            <h2 className="heading-lg text-background mb-4">{contato.titulo}</h2>
            <p className="text-sm sm:text-base text-background/70">{contato.texto}</p>
          </div>

          <div
            className={`transition-all duration-700 delay-150 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {status === "sucesso" ? (
              <div
                className="bg-background/5 p-6 sm:p-8 text-center space-y-5"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="w-8 h-8 mx-auto text-background/80" strokeWidth={1.5} />
                <p className="text-sm sm:text-base text-background">{contato.sucesso}</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-transparent text-background font-semibold border border-background/30 rounded-sm hover:border-background/60 hover:bg-background/5 transition-all text-sm"
                >
                  {contato.enviarOutra}
                </button>
              </div>
            ) : (
              <form onSubmit={enviar} noValidate className="space-y-5">
                <div>
                  <label htmlFor="contato-assunto" className={rotuloClasse}>
                    {contato.rotulos.assunto}
                  </label>
                  <select
                    id="contato-assunto"
                    value={assunto}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (isAssuntoId(v)) setAssunto(v as AssuntoId);
                    }}
                    className={`${campoClasse} appearance-none cursor-pointer`}
                  >
                    {(Object.keys(ASSUNTOS) as AssuntoId[]).map((id) => (
                      <option key={id} value={id} className="bg-background text-foreground">
                        {ASSUNTOS[id]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contato-nome" className={rotuloClasse}>
                      {contato.rotulos.nome}
                    </label>
                    <input
                      id="contato-nome"
                      type="text"
                      autoComplete="name"
                      value={campos.nome}
                      onChange={(e) => atualizar("nome", e.target.value)}
                      aria-invalid={!!erros.nome}
                      aria-describedby={erros.nome ? "erro-nome" : undefined}
                      className={campoClasse}
                    />
                    {erros.nome && (
                      <p id="erro-nome" className={erroClasse}>
                        {erros.nome}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contato-email" className={rotuloClasse}>
                      {contato.rotulos.email}
                    </label>
                    <input
                      id="contato-email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={campos.email}
                      onChange={(e) => atualizar("email", e.target.value)}
                      aria-invalid={!!erros.email}
                      aria-describedby={erros.email ? "erro-email" : undefined}
                      className={campoClasse}
                    />
                    {erros.email && (
                      <p id="erro-email" className={erroClasse}>
                        {erros.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contato-mensagem" className={rotuloClasse}>
                    {contato.rotulos.mensagem}
                  </label>
                  <textarea
                    id="contato-mensagem"
                    rows={5}
                    value={campos.mensagem}
                    onChange={(e) => atualizar("mensagem", e.target.value)}
                    aria-invalid={!!erros.mensagem}
                    aria-describedby={erros.mensagem ? "erro-mensagem" : undefined}
                    className={`${campoClasse} resize-y`}
                  />
                  {erros.mensagem && (
                    <p id="erro-mensagem" className={erroClasse}>
                      {erros.mensagem}
                    </p>
                  )}
                </div>

                {/* Honeypot: invisível para pessoas, preenchido por robôs */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                />

                {status === "erro" && (
                  <p
                    className="text-sm text-background bg-background/10 p-4 rounded-sm"
                    role="alert"
                  >
                    {contato.erroEnvio}{" "}
                    <a href={`mailto:${links.email}`} className="underline underline-offset-2">
                      {links.email}
                    </a>
                    .
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={enviando}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 bg-background text-foreground font-semibold transition-all rounded-sm hover:opacity-90 hover:-translate-y-0.5 text-sm sm:text-base disabled:opacity-60 disabled:hover:translate-y-0 disabled:cursor-wait"
                    style={{ minHeight: "48px" }}
                  >
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    {enviando ? contato.enviando : contato.botao}
                  </button>
                  <p className="text-xs text-background/50 sm:max-w-[16rem]">
                    {contato.privacidade}
                  </p>
                </div>
              </form>
            )}

            <div className="mt-10 pt-8 border-t border-background/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-background/70">
              <p>
                {contato.alternativaEmail}{" "}
                <a
                  href={`mailto:${links.email}`}
                  className="text-background font-medium underline-offset-2 hover:underline select-all"
                >
                  {links.email}
                </a>
              </p>
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-background/70 hover:text-background transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {contato.alternativaInstagram}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
