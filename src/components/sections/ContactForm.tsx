"use client";
import { useEffect, useId, useRef, useState } from "react";
import { Check, Loader2, AlertCircle } from "lucide-react";
import { SERVICES, validateContact, type ContactPayload, type FieldErrors } from "@/lib/contact-schema";
import { maskPhone } from "@/lib/phone";
import { getDirectContactHref, directContactLabel, hasWhatsApp } from "@/config/site";
import { Arrow } from "@/components/ui/Arrow";

const EMPTY: ContactPayload = { name: "", company: "", phone: "", email: "", city: "", service: "", message: "", website: "" };
type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [data, setData] = useState<ContactPayload>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  // serviço pré-selecionado a partir da seção Soluções
  useEffect(() => {
    const onService = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (SERVICES.includes(v as (typeof SERVICES)[number])) setData((d) => ({ ...d, service: v }));
    };
    window.addEventListener("dms:service", onService);
    return () => window.removeEventListener("dms:service", onService);
  }, []);

  const set = (k: keyof ContactPayload, v: string) => {
    const next = { ...data, [k]: k === "phone" ? maskPhone(v) : v };
    setData(next);
    if (touched[k]) setErrors(validateContact(next));
  };
  const blur = (k: keyof ContactPayload) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateContact(data));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateContact(data);
    setErrors(errs);
    setTouched({ name: true, company: true, phone: true, email: true, city: true, service: true, message: true });
    if (Object.keys(errs).length) {
      const first = formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("success");
        return;
      }
      if (json.error === "validation" && json.errors) setErrors(json.errors);
      setErrorMsg(
        json.error === "not_configured"
          ? `O envio automático ainda está sendo configurado. Fale conosco agora pelo ${directContactLabel}.`
          : json.error === "rate_limited"
            ? "Muitas tentativas em sequência. Aguarde alguns minutos e tente novamente."
            : `Não foi possível enviar agora. Tente novamente ou fale conosco pelo ${directContactLabel}.`,
      );
      setStatus("error");
    } catch {
      setErrorMsg(`Falha de conexão. Verifique sua internet ou fale conosco pelo ${directContactLabel}.`);
      setStatus("error");
    }
  };

  const waMessage = `Olá, DMS Strategy! Sou ${data.name || "—"}, da ${data.company || "—"} (${data.city || "—"}). Tenho interesse em ${data.service || "barramento blindado"}. ${data.message}`;

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[520px] flex-col justify-center rounded-[22px] bg-grafite p-8 text-white md:p-12">
        <span className="mb-8 grid size-14 place-items-center rounded-full bg-roxo">
          <Check size={22} strokeWidth={2} aria-hidden="true" />
        </span>
        <h3 className="text-3xl font-semibold tracking-[-0.03em]">Solicitação enviada.</h3>
        <p className="mt-4 max-w-sm leading-relaxed text-white/60">
          Obrigado, {data.name.split(" ")[0]}. Nossa equipe recebeu os dados do seu projeto e retornará pelo contato informado.
        </p>
        {hasWhatsApp && (
          <a href={getDirectContactHref(waMessage)} target="_blank" rel="noopener noreferrer" className="link-line mt-8 self-start text-sm text-white/80">
            Prefere agilizar? Continue pelo WhatsApp ↗
          </a>
        )}
        <button type="button" className="link-line mt-4 self-start text-sm text-white/50" onClick={() => { setData(EMPTY); setTouched({}); setStatus("idle"); }}>
          Enviar nova solicitação
        </button>
      </div>
    );
  }

  const field = (k: keyof ContactPayload) => {
    const id = `${uid}-${k}`;
    const err = touched[k] ? errors[k] : undefined;
    const ok = touched[k] && !errors[k] && String(data[k] ?? "").length > 0;
    return { id, err, ok, describedBy: err ? `${id}-err` : undefined };
  };

  const Input = ({ k, label, type = "text", autoComplete, inputMode, className = "" }: { k: keyof ContactPayload; label: string; type?: string; autoComplete?: string; inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]; className?: string }) => {
    const f = field(k);
    return (
      <div className={`field ${f.err ? "has-error" : ""} ${f.ok ? "is-valid" : ""} ${className}`}>
        <input
          id={f.id}
          name={k}
          type={type}
          value={data[k] ?? ""}
          onChange={(e) => set(k, e.target.value)}
          onBlur={() => blur(k)}
          placeholder=" "
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={!!f.err}
          aria-describedby={f.describedBy}
          required
        />
        <label htmlFor={f.id}>{label}</label>
        {f.ok && <Check className="field-ok" size={16} aria-hidden="true" />}
        {f.err && (
          <p id={`${f.id}-err`} className="field-error">
            {f.err}
          </p>
        )}
      </div>
    );
  };

  const svc = field("service");
  const msg = field("message");

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="rounded-[22px] bg-branco p-6 shadow-[0_40px_80px_-50px_rgba(15,12,19,0.35)] ring-1 ring-black/[0.05] md:p-10" aria-describedby={`${uid}-note`}>
      <div className="mb-8 flex items-center justify-between">
        <p className="tech-label text-grafite/60">Solicitação de orçamento</p>
        <p className="tech-label text-grafite/60">Todos os campos são obrigatórios</p>
      </div>
      <div className="grid gap-x-6 sm:grid-cols-2">
        {Input({ k: "name", label: "Nome", autoComplete: "name" })}
        {Input({ k: "company", label: "Empresa", autoComplete: "organization" })}
        {Input({ k: "phone", label: "Telefone / WhatsApp", type: "tel", autoComplete: "tel-national", inputMode: "tel" })}
        {Input({ k: "email", label: "E-mail", type: "email", autoComplete: "email", inputMode: "email" })}
        {Input({ k: "city", label: "Cidade / Estado", autoComplete: "address-level2" })}
        <div className={`field ${svc.err ? "has-error" : ""} ${svc.ok ? "is-valid" : ""}`}>
          <select
            id={svc.id}
            name="service"
            value={data.service}
            onChange={(e) => set("service", e.target.value)}
            onBlur={() => blur("service")}
            aria-invalid={!!svc.err}
            aria-describedby={svc.describedBy}
            required
            className={data.service ? "has-value" : ""}
          >
            <option value="" disabled hidden></option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <label htmlFor={svc.id}>Serviço de interesse</label>
          <svg className="field-caret" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
          {svc.err && <p id={`${svc.id}-err`} className="field-error">{svc.err}</p>}
        </div>
      </div>
      <div className={`field ${msg.err ? "has-error" : ""} ${msg.ok ? "is-valid" : ""}`}>
        <textarea
          id={msg.id}
          name="message"
          rows={4}
          value={data.message}
          onChange={(e) => set("message", e.target.value)}
          onBlur={() => blur("message")}
          placeholder=" "
          maxLength={3000}
          aria-invalid={!!msg.err}
          aria-describedby={msg.describedBy}
          required
        />
        <label htmlFor={msg.id}>Descrição do projeto</label>
        {msg.err && <p id={`${msg.id}-err`} className="field-error">{msg.err}</p>}
      </div>

      {/* honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" name="website" value={data.website} onChange={(e) => set("website", e.target.value)} />
        </label>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-6 flex gap-3 rounded-xl border border-roxo/20 bg-roxo/[0.05] p-4 text-sm text-grafite/80">
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-roxo" aria-hidden="true" />
          <div>
            <p>{errorMsg}</p>
            <a href={getDirectContactHref(hasWhatsApp ? waMessage : undefined)} target="_blank" rel="noopener noreferrer" className="link-line mt-2 inline-block font-medium text-roxo">
              Abrir {directContactLabel} ↗
            </a>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${uid}-note`} className="max-w-[18rem] text-xs leading-relaxed text-grafite/60">
          Seus dados são usados apenas para responder a esta solicitação. Veja a{" "}
          <a href="/politica-de-privacidade" className="underline underline-offset-2 hover:text-roxo">política de privacidade</a>.
        </p>
        <button type="submit" className="btn btn-primary" disabled={status === "submitting"} aria-busy={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Enviando…
            </>
          ) : (
            <>
              Solicitar orçamento <Arrow />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
