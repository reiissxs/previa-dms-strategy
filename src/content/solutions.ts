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
    id: "montagem",
    index: "01",
    title: "Montagem",
    description: "Instalação e montagem de barramento blindado, suportes, emendas e derivações.",
    points: ["Posicionamento e fixação", "Emendas e derivações", "Controle de torque"],
    image: {
      src: "/images/obras/dms-execucao-01.jpg",
      alt: "Linhas de barramento blindado montadas pela DMS Strategy no teto de uma obra",
      position: "50% 22%",
    },
    illustrative: false,
    glow: "rgba(117,44,185,0.55)",
  },
  {
    id: "manutencao",
    index: "02",
    title: "Manutenção",
    description: "Manutenção preventiva e corretiva, desmontagem e remontagem de trechos.",
    points: ["Preventiva", "Corretiva", "Desmontagem e remontagem"],
    image: {
      src: "/images/obras/shaft-instalacao.jpg",
      alt: "Prumadas de barramento blindado instaladas em shaft",
      position: "50% 50%",
    },
    illustrative: false,
    glow: "rgba(168,85,247,0.45)",
  },
  {
    id: "inspecao",
    index: "03",
    title: "Inspeção",
    description: "Inspeção visual, mecânica e de montagem, com identificação dos pontos verificados.",
    points: ["Inspeção visual e mecânica", "Emendas e fixações", "Identificação dos pontos"],
    image: {
      src: "/images/obras/componente-inspecao.jpg",
      alt: "Componente de barramento com etiqueta de identificação e controle de inspeção da DMS",
      position: "50% 35%",
    },
    illustrative: false,
    glow: "rgba(117,44,185,0.5)",
  },
  {
    id: "ensaios",
    index: "04",
    title: "Ensaios",
    description: "Verificações elétricas, medições de isolamento e controles previstos no escopo.",
    points: ["Resistência de isolamento", "Verificações elétricas", "Registro das medições"],
    image: {
      src: "/images/obras/dms-manutencao-01.jpg",
      alt: "Megômetro sobre quadro alimentado por barramento blindado durante ensaio",
      position: "50% 25%",
    },
    illustrative: false,
    glow: "rgba(168,85,247,0.5)",
  },
  {
    id: "comissionamento",
    index: "05",
    title: "Comissionamento",
    description: "Consolidação de verificações, registros de campo e relatório técnico.",
    points: ["Consolidação dos resultados", "Registros de campo", "Relatório técnico"],
    image: {
      src: "/images/obras/caixa-mecanica.jpg",
      alt: "Caixa de barramento com selo DMS de aprovado",
      position: "50% 55%",
    },
    illustrative: false,
    glow: "rgba(72,21,120,0.7)",
  },
  {
    id: "consultoria",
    index: "06",
    title: "Consultoria",
    description: "Apoio técnico para planejamento, diagnóstico e solução de interferências.",
    points: ["Planejamento", "Diagnóstico", "Solução de interferências"],
    image: {
      src: "/images/obras/campo-execucao.jpg",
      alt: "Profissional em campo junto a linhas de barramento blindado",
      position: "50% 40%",
    },
    illustrative: false,
    glow: "rgba(117,44,185,0.55)",
  },
  {
    id: "documentacao",
    index: "07",
    title: "ART / Documentação",
    description: "Organização da documentação técnica aplicável ao serviço contratado.",
    points: ["ART", "Documentação técnica", "Registro fotográfico"],
    image: {
      src: "/images/obras/barramento-selo-dms.jpg",
      alt: "Barramento blindado com selo DMS de aprovado",
      position: "50% 50%",
    },
    illustrative: false,
    glow: "rgba(168,85,247,0.45)",
  },
];
