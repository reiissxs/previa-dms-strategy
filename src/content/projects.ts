/**
 * Galeria de obras.
 *
 * IMPORTANTE: os itens abaixo NÃO são obras da DMS Strategy. São exemplos de
 * aplicação típica do barramento blindado, ilustrados com renderizações 3D
 * próprias do site (`illustrative: true`).
 *
 * Para publicar obras reais, substitua cada item pelos dados confirmados
 * (nome, localização, serviço) e fotos autorizadas, e defina `illustrative: false`.
 */
export type Project = {
  id: string;
  title: string;
  location: string;
  service: string;
  summary: string;
  cover: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  illustrative: boolean;
};

export const projects: Project[] = [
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
