import Image from "next/image";
import { RevealScope, Lines } from "@/components/ui/RevealScope";
import { Symbol } from "@/components/brand/Logo";

const PILLARS = [
  { n: "01", t: "Precisão técnica", d: "Execução orientada pelas especificações de cada projeto." },
  { n: "02", t: "Segurança", d: "Atenção às condições seguras em todas as etapas de trabalho." },
  { n: "03", t: "Planejamento", d: "Etapas organizadas para integrar a instalação ao cronograma da obra." },
  { n: "04", t: "Compromisso", d: "Acompanhamento próximo, da instalação ao comissionamento." },
];

export function About() {
  return (
    <section id="empresa" data-theme="light" aria-labelledby="empresa-title" className="relative overflow-clip bg-gelo">
      <RevealScope className="container-dms relative pb-[var(--section-y)] pt-[calc(var(--section-y)*0.75)]">
        {/* linhas arquitetônicas */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[var(--gutter)] right-[var(--gutter)] hidden lg:block">
          <div className="absolute inset-y-0 left-[41.666%] w-px bg-grafite/[0.06]" />
          <div className="absolute inset-y-0 right-0 w-px bg-grafite/[0.06]" />
        </div>

        <div className="mb-14 flex items-center justify-between gap-6 md:mb-20">
          <p className="eyebrow flex items-center gap-3 text-grafite/60" data-reveal="fade">
            <Symbol className="h-3 w-auto" /> A empresa
          </p>
          <p className="tech-label hidden text-grafite/60 md:block" data-reveal="fade">
            DMS Strategy — Barramento blindado
          </p>
        </div>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="empresa-title" className="headline text-[length:var(--text-h2)] text-grafite">
              <Lines lines={["Engenharia que", "conecta", <span key="g" className="text-roxo">grandes projetos.</span>]} />
            </h2>
            <div className="mt-10 max-w-[30rem] space-y-5 text-[length:var(--text-lead)] leading-relaxed text-grafite/70 md:mt-14">
              <p data-reveal="fade">
                A DMS Strategy é especializada em sistemas de barramento blindado, atuando na execução, manutenção e comissionamento de instalações elétricas.
              </p>
              <p data-reveal="fade" data-delay="0.1">
                Nossa atuação integra conhecimento técnico, planejamento e acompanhamento das etapas de cada projeto.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-4" data-reveal="fade">
              <span className="brushed block h-10 w-1.5 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" aria-hidden="true" />
              <p className="tech-label max-w-[16rem] leading-relaxed text-grafite/60">Execução · Manutenção · Comissionamento</p>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <figure className="relative">
              <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-grafite md:aspect-[5/6]">
                <div data-parallax="0.14" className="absolute inset-[-8%]">
                  <Image
                    src="/images/render-plant.jpg"
                    alt="Ilustração 3D de linha de barramento blindado suspensa em galpão"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,7,11,0.55))]" />
              </div>
              {/* detalhe metálico */}
              <div aria-hidden="true" className="brushed absolute -left-3 top-10 h-24 w-1.5 rounded-full md:-left-5" />
              <figcaption className="mt-4 flex items-start justify-between gap-6 text-xs text-grafite/60">
                <span className="tech-label">Imagem ilustrativa</span>
                <span className="max-w-[18rem] text-right">Renderização conceitual. Substituir por fotografia real de obra da DMS Strategy.</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Pilares */}
        <div className="mt-[calc(var(--section-y)*0.8)]">
          <div className="hairline text-grafite" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
            {PILLARS.map((p) => (
              <li key={p.n} className="group relative border-b border-grafite/10 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:py-10 lg:pl-8 lg:first:pl-0 lg:last:border-r-0">
                <span className="tech-label text-roxo">{p.n}.</span>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-grafite md:text-2xl">{p.t}</h3>
                <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-grafite/60">{p.d}</p>
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-0 bg-roxo transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:w-full lg:bottom-[-1px]" />
              </li>
            ))}
          </ul>
        </div>
      </RevealScope>
    </section>
  );
}
