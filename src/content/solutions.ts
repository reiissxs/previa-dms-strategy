export type Solution = {
  id: string;
  index: string;
  title: string;
  description: string;
  points: string[];
  image: { src: string; alt: string; position?: string };
  /** true = renderização 3D ilustrativa; false = foto real de trabalho da DMS */
  illustrative: boolean;
  /** Cor de luz ambiente aplicada à área visual */
  glow: string;
};

export const solutions: Solution[] = [
  {
    id: "execucao",
    index: "01",
    title: "Execução",
    description:
      "Instalação e montagem de sistemas de barramento blindado conforme as necessidades e especificações de cada projeto.",
    points: ["Montagem de trechos e conexões", "Fixação e alinhamento", "Acompanhamento da instalação"],
    image: {
      src: "/images/obras/dms-execucao-01.jpg",
      alt: "Linhas de barramento blindado instaladas pela DMS Strategy no teto de uma obra",
      position: "50% 22%",
    },
    illustrative: false,
    glow: "rgba(117,44,185,0.55)",
  },
  {
    id: "manutencao",
    index: "02",
    title: "Manutenção",
    description:
      "Serviços de manutenção preventiva e corretiva voltados à continuidade operacional das instalações.",
    points: ["Manutenção preventiva", "Manutenção corretiva", "Continuidade operacional"],
    image: {
      src: "/images/obras/dms-manutencao-01.jpg",
      alt: "Quadro elétrico alimentado por barramento blindado em manutenção pela DMS Strategy",
      position: "50% 40%",
    },
    illustrative: false,
    glow: "rgba(168,85,247,0.45)",
  },
  {
    id: "comissionamento",
    index: "03",
    title: "Comissionamento",
    description:
      "Verificações e testes para avaliar o funcionamento do sistema antes de sua entrada em operação.",
    points: ["Verificações do sistema", "Testes de funcionamento", "Liberação para operação"],
    image: {
      src: "/images/render-riser.jpg",
      alt: "Ilustração 3D de prumada vertical de barramento blindado em shaft",
    },
    illustrative: true,
    glow: "rgba(72,21,120,0.7)",
  },
];
