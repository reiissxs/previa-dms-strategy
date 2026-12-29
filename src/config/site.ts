/**
 * Informações editáveis da DMS Strategy.
 * Centralize aqui qualquer dado institucional. Itens marcados como PENDENTE
 * aguardam confirmação da empresa e NÃO devem ser preenchidos com dados inventados.
 */

const digits = (v?: string) => (v ?? "").replace(/\D/g, "");

// Dados oficiais (portfólio institucional 2026). Variáveis de ambiente, se definidas, têm prioridade.
const whatsappNumber = digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) || "5511978861876";
const contactEmail = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim() || "dms.inovacao@gmail.com";

export const siteConfig = {
  name: "DMS Strategy",
  legalName: "DMS Strategy Inovação & Qualidade Ltda.",
  tagline: "Barramento blindado",
  motto: "Inovação & Qualidade",
  slogan: "Solucionando o presente, planejando o futuro.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",
  title: "DMS Strategy | Especialistas em Barramento Blindado",
  description:
    "Montagem, manutenção, inspeção, ensaios e comissionamento de barramentos blindados. Experiência multimarcas e controle técnico do componente ao relatório.",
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
    phoneDisplay: "(11) 97886-1876",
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
    { name: "MMA Instalações", logo: "/images/parceiros/mma.webp" },
    { name: "Sanhidrel Engekit", logo: "/images/parceiros/sanhidrel.webp" },
    { name: "OMA Condomínios", logo: "/images/parceiros/oma.webp" },
    { name: "Trisul", logo: "/images/parceiros/trisul.webp" },
  ] as { name: string; logo: string | null; monogram?: string }[],

  /** Fabricantes de barramento blindado com experiência de campo (áudio do responsável + portfólio 2026; logos dos sites oficiais). */
  manufacturers: [
    { name: "GIMI Pogliano", group: "Grupo GIMI", logo: "/images/fabricantes/gimi-pogliano.webp" },
    { name: "XBAR System", logo: "/images/fabricantes/xbar-system.webp" },
    { name: "Helzin Solutions", logo: "/images/fabricantes/helzin.webp" },
    { name: "Maxbar", logo: "/images/fabricantes/maxbar.webp" },
    { name: "Novemp", logo: "/images/fabricantes/novemp.webp" },
    { name: "Megabarre", logo: "/images/fabricantes/megabarre.webp" },
    { name: "Vepan", logo: "/images/fabricantes/vepan.webp" },
  ] as { name: string; group?: string; logo: string }[],

  /** Obras e frentes citadas no histórico da DMS (portfólio 2026). */
  workHistory: [
    "Baronesa",
    "Alameda Itu",
    "YEP Pinheiros",
    "Esquina Jardim",
    "Praça Mooca",
    "Angélica",
    "ISA Brooklin",
    "QG Vila Olímpia",
    "Tavares Cabral 170",
    "Melo Alves",
    "Most Moema",
    "Jerônimo",
    "Jota",
    "Gamaro",
    "Pompeia",
    "Maracantins",
    "Barroco",
    "SOUE Nahas",
    "Camino",
    "Vereador José Diniz",
    "By Side Barra Funda",
    "Chácara Klabin",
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
