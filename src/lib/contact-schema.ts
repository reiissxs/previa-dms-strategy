import { isValidEmail, isValidPhone } from "./phone";

export const SERVICES = ["Montagem", "Manutenção", "Inspeção", "Ensaios", "Comissionamento", "Consultoria", "ART / Documentação", "Ainda não sei / Outro"] as const;

export type ContactPayload = {
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  message: string;
  website?: string; // honeypot
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

export function validateContact(d: Partial<ContactPayload>): FieldErrors {
  const e: FieldErrors = {};
  const s = (v?: string) => (v ?? "").trim();
  if (s(d.name).length < 2) e.name = "Informe seu nome.";
  if (s(d.company).length < 2) e.company = "Informe a empresa.";
  if (!isValidPhone(s(d.phone))) e.phone = "Informe um telefone com DDD.";
  if (!isValidEmail(s(d.email))) e.email = "Informe um e-mail válido.";
  if (s(d.city).length < 2) e.city = "Informe cidade e estado.";
  if (!SERVICES.includes(s(d.service) as (typeof SERVICES)[number])) e.service = "Selecione um serviço.";
  if (s(d.message).length < 10) e.message = "Descreva brevemente o projeto (mín. 10 caracteres).";
  if (s(d.message).length > 3000) e.message = "Limite de 3000 caracteres.";
  return e;
}
