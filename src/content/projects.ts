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
    id: "prumadas-shaft",
    title: "Prumadas em shaft",
    location: "Registro de campo",
    service: "Montagem",
    summary:
      "Montagem de prumadas verticais de barramento blindado em shafts, com caixas de derivação para alimentação dos pavimentos.",
    cover: { src: "/images/obras/shaft-instalacao.jpg", alt: "Prumadas de barramento blindado em shaft", position: "50% 45%" },
    gallery: [
      { src: "/images/obras/shaft-instalacao.jpg", alt: "Prumadas de barramento blindado instaladas em shaft" },
      { src: "/images/obras/shaft-caixas.jpg", alt: "Caixas de derivação junto à prumada de barramento" },
    ],
    illustrative: false,
  },
  {
    id: "caixas-quadros",
    title: "Caixas e quadros de derivação",
    location: "Registro de campo",
    service: "Montagem",
    summary:
      "Instalação de caixas mecânicas e quadros alimentados pelo barramento, com sinalização de segurança e selo de aprovação DMS.",
    cover: { src: "/images/obras/caixa-mecanica.jpg", alt: "Caixa mecânica com selo DMS de aprovado e sinalização de 220 V", position: "50% 60%" },
    gallery: [
      { src: "/images/obras/caixa-mecanica.jpg", alt: "Caixa mecânica com selo DMS de aprovado" },
      { src: "/images/obras/frente-de-obra.jpg", alt: "Quadro instalado em frente de obra" },
    ],
    illustrative: false,
  },
  {
    id: "controle-inspecao",
    title: "Controle e inspeção",
    location: "Registro de campo",
    service: "Inspeção",
    summary:
      "Identificação visual, etiquetas de controle e selo de aprovação registram os pontos verificados em cada componente do sistema.",
    cover: { src: "/images/obras/barramento-selo-dms.jpg", alt: "Barramento blindado com selo DMS de aprovado", position: "50% 50%" },
    gallery: [
      { src: "/images/obras/barramento-selo-dms.jpg", alt: "Barramento blindado com selo DMS de aprovado" },
      { src: "/images/obras/componente-identificacao.jpg", alt: "Etiqueta DMS de identificação e controle de inspeção" },
      { src: "/images/obras/componente-inspecao.jpg", alt: "Componente do barramento identificado após inspeção" },
    ],
    illustrative: false,
  },
  {
    id: "edificacoes",
    title: "Edificações atendidas",
    location: "Registro de campo",
    service: "Obras",
    summary:
      "Registros de edificações em que a DMS atuou com sistemas de barramento blindado. As imagens são apresentadas sem atribuição de obra quando não confirmada.",
    cover: { src: "/images/obras/edificacao-01.jpg", alt: "Edifício residencial concluído", position: "50% 40%" },
    gallery: [
      { src: "/images/obras/edificacao-01.jpg", alt: "Edifício residencial concluído" },
      { src: "/images/obras/edificacao-02.jpg", alt: "Edifício em construção" },
      { src: "/images/obras/edificacao-03.jpg", alt: "Edifício em construção com tela de proteção" },
      { src: "/images/obras/edificacao-04.jpg", alt: "Edifícios em obra" },
    ],
    illustrative: false,
  },
];
