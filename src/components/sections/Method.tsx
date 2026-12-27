import Image from "next/image";
import { RevealScope, Lines } from "@/components/ui/RevealScope";

const STEPS = [
  { t: "Planejamento", d: "Escopo, projeto, sequência de execução e condições do local." },
  { t: "Conferência", d: "Barramentos, emendas, suportes, tampas, parafusos e acessórios." },
  { t: "Preparação", d: "Organização da frente de serviço e preparação de shafts e passagens." },
  { t: "Montagem", d: "Posicionamento, fixação, emendas, derivações e componentes." },
  { t: "Torqueamento", d: "Controle do aperto conforme especificação aplicável ao sistema." },
  { t: "Inspeção", d: "Verificação visual, mecânica e identificação dos pontos controlados." },
  { t: "Ensaios", d: "Medições e verificações elétricas previstas no procedimento." },
  { t: "Entrega", d: "Registros, relatório técnico, comissionamento e documentação." },
];

const CONTROLS = ["Conferência de materiais", "Inspeção de emendas e fixações", "Controle de torque", "Ensaios elétricos", "Registro fotográfico", "Relatório técnico"];

const RESOURCES = [
  { t: "Minipa MI-1000A", d: "Megômetro utilizado para ensaios de resistência de isolamento." },
  { t: "Torquímetro 28–210 Nm", d: "Ferramenta para controle de torque em conexões e emendas." },
  { t: "Registros de campo", d: "Medições, identificação dos pontos verificados e documentação fotográfica." },
  { t: "Comissionamento", d: "Consolidação dos resultados e emissão de documentação técnica." },
];

const PHOTOS = [
  { src: "/images/obras/shaft-caixas.jpg", alt: "Caixas de derivação de barramento em shaft", caption: "Inspeção e componentes" },
  { src: "/images/obras/componente-identificacao.jpg", alt: "Etiqueta DMS de identificação e controle de inspeção em componente do barramento", caption: "Identificação e controle de inspeção" },
  { src: "/images/obras/frente-de-obra.jpg", alt: "Quadro instalado em frente de obra", caption: "Frente de obra" },
];

export function Method() {
  return (
    <section id="metodo" data-theme="light" aria-labelledby="metodo-title" className="relative overflow-clip bg-gelo">
      <RevealScope className="container-dms py-[var(--section-y)]">
        <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-8 text-roxo" data-reveal="fade">Como executamos</p>
            <h2 id="metodo-title" className="headline text-[length:var(--text-h2)] text-grafite">
              <Lines lines={["Método DMS.", <span key="m" className="text-grafite/50">Do planejamento à entrega.</span>]} />
            </h2>
          </div>
          <p className="max-w-[26rem] text-sm leading-relaxed text-grafite/65 lg:text-right" data-reveal="fade">
            Procedimentos e sequência de execução padronizados orientam a rotina de campo em cada obra.
          </p>
        </div>

        {/* 8 etapas */}
        <ol className="grid grid-cols-2 border-t border-grafite/10 lg:grid-cols-4" data-reveal="stagger">
          {STEPS.map((s, i) => (
            <li key={s.t} className="group relative border-b border-grafite/10 py-6 pr-4 sm:pr-8 lg:py-10">
              <span className="block text-[clamp(2.2rem,1.6rem+1.6vw,3.2rem)] font-semibold leading-none tracking-[-0.05em] text-roxo/90">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-grafite md:mt-5 md:text-2xl">{s.t}</h3>
              <p className="mt-2 max-w-[17rem] text-sm leading-relaxed text-grafite/60">{s.d}</p>
              <span aria-hidden="true" className="absolute bottom-[-1px] left-0 h-px w-0 bg-roxo transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" />
            </li>
          ))}
        </ol>

        {/* Controle técnico */}
        <div className="mt-[calc(var(--section-y)*0.8)] grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6 text-roxo" data-reveal="fade">Qualidade</p>
            <h3 className="text-[clamp(1.9rem,1.2rem+2.2vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-grafite" data-reveal="fade">
              Controle técnico.<br />
              <span className="text-roxo">Do componente ao relatório.</span>
            </h3>
            <p className="mt-6 max-w-[30rem] leading-relaxed text-grafite/65" data-reveal="fade">
              Identificação visual, registros de inspeção e instrumentos de medição acompanham as etapas críticas da montagem e transformam a execução de campo em evidência técnica e documentação de entrega.
            </p>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2" data-reveal="stagger">
              {CONTROLS.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm font-medium text-grafite/80">
                  <span aria-hidden="true" className="block size-1.5 shrink-0 rounded-full bg-roxo" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="tech-label mb-5 text-grafite/60">Recursos técnicos — medição, torque e verificação</p>
            <ul className="grid gap-3 sm:grid-cols-2" data-reveal="stagger">
              {RESOURCES.map((r) => (
                <li key={r.t} className="rounded-[6px] border border-grafite/10 bg-branco p-6 transition-colors duration-500 hover:border-roxo/40">
                  <h4 className="text-lg font-semibold tracking-[-0.02em] text-roxo">{r.t}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-grafite/65">{r.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Registros */}
        <ul className="mt-14 grid grid-cols-3 gap-2 sm:gap-4" data-reveal="stagger">
          {PHOTOS.map((p) => (
            <li key={p.src}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-grafite">
                  <Image src={p.src} alt={p.alt} fill sizes="33vw" className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] hover:scale-[1.04]" />
                </div>
                <figcaption className="tech-label mt-3 text-[0.6rem] text-grafite/60 sm:text-xs">{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </RevealScope>
    </section>
  );
}
