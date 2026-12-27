/**
 * Informações editáveis da DMS Strategy.
 * Centralize aqui qualquer dado institucional. Itens marcados como PENDENTE
 * aguardam confirmação da empresa e NÃO devem ser preenchidos com dados inventados.
 */

const digits = (v?: string) => (v ?? "").replace(/\D/g, "");

const whatsappNumber = digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
const contactEmail = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();

export const siteConfig = {
  name: "DMS Strategy",
  legalName: "DMS Strategy", // PENDENTE: razão social
  tagline: "Barramento blindado",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",
  title: "DMS Strategy | Especialistas em Barramento Blindado",
  description:
    "Execução, manutenção e comissionamento de barramentos blindados para projetos de infraestrutura elétrica. Conheça a DMS Strategy.",
  segment: "Engenharia elétrica especializada em barramentos blindados (Busway)",

  social: {
    instagram: {
      handle: "@dms.strategy",
      url: "https://www.instagram.com/dms.strategy/",
    },
  },

  contact: {
    /** Apenas dígitos com DDI + DDD. Vazio = não configurado. */
    whatsapp: whatsappNumber,
    email: contactEmail,
    // PENDENTE: endereço, cidade/UF de atuação, horário de atendimento.
  },

  /** Clientes e parceiros informados pelo responsável (logos dos perfis oficiais no Instagram). */
  clients: [
    { name: "Rocontec Construções", logo: "/images/parceiros/rocontec.webp" },
    { name: "ConstruCompany", logo: "/images/parceiros/construcompany.webp" },
    { name: "Libercon Engenharia", logo: "/images/parceiros/libercon.webp" },
    { name: "CCR Engenharia", logo: "/images/parceiros/ccr.webp" },
    { name: "P4 Engenharia", logo: "/images/parceiros/p4.webp" },
    { name: "REM Construtora", logo: "/images/parceiros/rem.webp" },
  ],

  nav: [
    { label: "Início", href: "#inicio", id: "inicio" },
    { label: "Empresa", href: "#empresa", id: "empresa" },
    { label: "Soluções", href: "#solucoes", id: "solucoes" },
    { label: "Obras", href: "#obras", id: "obras" },
    { label: "Contato", href: "#contato", id: "contato" },
  ],
} as const;

export const hasWhatsApp = siteConfig.contact.whatsapp.length >= 10;

/** Link de conversa direta. Sem WhatsApp configurado, usa o Instagram oficial. */
export function getDirectContactHref(message?: string) {
  if (hasWhatsApp) {
    const text = encodeURIComponent(
      message ?? "Olá, DMS Strategy! Gostaria de falar com um especialista sobre barramento blindado.",
    );
    return `https://wa.me/${siteConfig.contact.whatsapp}?text=${text}`;
  }
  return siteConfig.social.instagram.url;
}

export const directContactLabel = hasWhatsApp ? "WhatsApp" : "Instagram";
