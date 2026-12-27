/**
 * Galeria de obras.
 *
 * Itens com `illustrative: false` são registros reais de trabalhos da DMS
 * Strategy (fotos enviadas pelo responsável). Itens com `illustrative: true`
 * são aplicações típicas ilustradas com renderizações 3D e aparecem marcados
 * como "Imagem ilustrativa"; remova-os à medida que novas fotos reais chegarem.
 */
export type Project = {
  id: string;
  title: string;
  location: string;
  service: string;
  summary: string;
  cover: { src: string; alt: string; position?: string };
  gallery: { src: string; alt: string }[];
  illustrative: boolean;
};

export const projects: Project[] = [
  {
    id: "execucao-barramento",
    title: "Instalação de barramento blindado",
    location: "Registro de obra",
    service: "Execução",
    summary:
      "Linhas de barramento blindado instaladas junto ao teto e conexão das derivações ao quadro de distribuição, com identificação das fases (R, S, T, N).",
    cover: {
      src: "/images/obras/dms-execucao-01.jpg",
      alt: "Linhas de barramento blindado instaladas no teto de uma obra, com nível a laser",
      position: "50% 22%",
    },
    gallery: [
      { src: "/images/obras/dms-execucao-01.jpg", alt: "Linhas de barramento blindado instaladas no teto de uma obra" },
      { src: "/images/obras/dms-execucao-02.jpg", alt: "Caixa de derivação do barramento conectada ao quadro de distribuição, com fases identificadas" },
    ],
    illustrative: false,
  },
  {
    id: "manutencao-quadro",
    title: "Manutenção em quadro elétrico",
    location: "Registro de obra",
    service: "Manutenção",
    summary:
      "Intervenção de manutenção em quadro alimentado por barramento blindado, com instrumento de medição em campo.",
    cover: {
      src: "/images/obras/dms-manutencao-01.jpg",
      alt: "Quadro elétrico aberto alimentado por barramento blindado, com instrumento de medição sobre o quadro",
      position: "50% 40%",
    },
    gallery: [
      { src: "/images/obras/dms-manutencao-01.jpg", alt: "Quadro elétrico em manutenção, alimentado por barramento blindado" },
    ],
    illustrative: false,
  },
  {
    id: "edificios-corporativos",
    title: "Edifícios corporativos",
    location: "Aplicação típica",
    service: "Execução",
    summary:
      "Prumadas e trechos horizontais de barramento blindado levam energia do quadro geral aos pavimentos com organização e menor ocupação de shafts.",
    cover: { src: "/images/render-riser.jpg", alt: "Ilustração de prumada de barramento blindado em shaft" },
    gallery: [
      { src: "/images/render-riser.jpg", alt: "Ilustração de prumada vertical de barramento blindado" },
      { src: "/images/render-joint.jpg", alt: "Ilustração de junção parafusada" },
    ],
    illustrative: true,
  },
  {
    id: "infraestrutura",
    title: "Infraestrutura e utilidades",
    location: "Aplicação típica",
    service: "Manutenção",
    summary:
      "Em corredores técnicos e salas elétricas, a manutenção preventiva e corretiva contribui para a continuidade operacional da distribuição.",
    cover: { src: "/images/render-corridor.jpg", alt: "Ilustração de barramento blindado em corredor técnico" },
    gallery: [
      { src: "/images/render-corridor.jpg", alt: "Ilustração de barramento suspenso em corredor técnico" },
      { src: "/images/render-copper.jpg", alt: "Ilustração de condutores de cobre do barramento" },
    ],
    illustrative: true,
  },
  {
    id: "industria",
    title: "Plantas industriais",
    location: "Aplicação típica",
    service: "Comissionamento",
    summary:
      "Antes da energização, verificações e testes ajudam a avaliar o funcionamento do sistema de barramento instalado.",
    cover: { src: "/images/render-plant.jpg", alt: "Ilustração de barramento blindado em galpão industrial" },
    gallery: [
      { src: "/images/render-plant.jpg", alt: "Ilustração de barramento blindado em galpão industrial" },
      { src: "/images/render-joint.jpg", alt: "Ilustração de detalhe de fixação" },
    ],
    illustrative: true,
  },
  {
    id: "detalhes",
    title: "Detalhe e acabamento",
    location: "Aplicação típica",
    service: "Execução",
    summary:
      "Conexões, fixações e alinhamento definem a qualidade final de uma linha de barramento blindado.",
    cover: { src: "/images/render-copper.jpg", alt: "Ilustração de condutores de cobre expostos na extremidade do barramento" },
    gallery: [
      { src: "/images/render-copper.jpg", alt: "Ilustração de condutores de cobre" },
      { src: "/images/render-joint.jpg", alt: "Ilustração de junção parafusada" },
    ],
    illustrative: true,
  },
];
