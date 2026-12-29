import Image from "next/image";
import { RevealScope, Lines } from "@/components/ui/RevealScope";
import { Symbol } from "@/components/brand/Logo";
import { siteConfig } from "@/config/site";

/** Números do portfólio institucional 2026. */
const STATS = [
  { v: "3 anos", t: "de mercado", d: "Especialização, proximidade técnica e atuação orientada à qualidade." },
  { v: "320 A", t: "a partir de", d: "Sistemas de barramento atendidos a partir de 320 A." },
  { v: "3.200 A", t: "até", d: "Experiência em sistemas de até 3.200 A." },
  { v: "24/7", t: "rotina de obra", d: "Atuação acompanhando a rotina e as frentes de cada obra." },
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
              <Lines lines={["Engenharia", "especializada", <span key="g1" className="text-roxo">em barramento</span>, <span key="g2" className="text-roxo">blindado.</span>]} />
            </h2>
            <div className="mt-10 max-w-[30rem] space-y-5 text-[length:var(--text-lead)] leading-relaxed text-grafite/70 md:mt-14">
              <p data-reveal="fade">
                Atuamos na montagem, manutenção, inspeção, ensaios e comissionamento de sistemas de barramento blindado, unindo experiência de campo, controle técnico e documentação.
              </p>
              <p data-reveal="fade" data-delay="0.1">
                O objetivo é entregar segurança, organização e confiabilidade em cada etapa do sistema, do recebimento à documentação de entrega.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-4" data-reveal="fade">
              <span className="brushed block h-10 w-1.5 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" aria-hidden="true" />
              <p className="tech-label max-w-[18rem] leading-relaxed text-grafite/60">{siteConfig.motto} · {siteConfig.slogan}</p>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <figure className="relative">
              <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-grafite md:aspect-[5/6]">
                <div data-parallax="0.14" className="absolute inset-[-8%]">
                  <Image
                    src="/images/obras/campo-execucao.jpg"
                    alt="Profissional da equipe em campo, junto às linhas de barramento blindado"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_35%]"
                  />
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,7,11,0.55))]" />
              </div>
              {/* detalhe metálico */}
              <div aria-hidden="true" className="brushed absolute -left-3 top-10 h-24 w-1.5 rounded-full md:-left-5" />
              <figcaption className="mt-4 flex items-start justify-between gap-6 text-xs text-grafite/60">
                <span className="tech-label">Registro de obra</span>
                <span className="max-w-[18rem] text-right">Execução em campo.</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Números */}
        <div className="mt-[calc(var(--section-y)*0.8)]">
          <div className="hairline text-grafite" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
            {STATS.map((p) => (
              <li key={p.v} className="group relative border-b border-grafite/10 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:py-10 lg:pl-8 lg:first:pl-0 lg:last:border-r-0">
                <span className="tech-label text-roxo">{p.t}</span>
                <p className="mt-4 text-[clamp(2.4rem,1.6rem+2.4vw,3.6rem)] font-semibold leading-none tracking-[-0.045em] text-grafite">{p.v}</p>
                <p className="mt-4 max-w-[18rem] text-sm leading-relaxed text-grafite/60">{p.d}</p>
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-0 bg-roxo transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:w-full lg:bottom-[-1px]" />
              </li>
            ))}
          </ul>
        </div>

        {/* Experiência multimarcas */}
        <div className="mt-[calc(var(--section-y)*0.7)] grid gap-10 rounded-[6px] bg-grafite p-8 text-white md:p-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-6 text-violeta" data-reveal="fade">Experiência multimarcas</p>
            <h3 className="text-[clamp(1.7rem,1.1rem+1.8vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]" data-reveal="fade">
              Conexão com quem fabrica.<br />
              <span className="text-white/45">Conhecimento de quem executa.</span>
            </h3>
            <p className="mt-6 max-w-[28rem] text-sm leading-relaxed text-white/60" data-reveal="fade">
              A DMS mantém relacionamento profissional e técnico direto com fabricantes e seus executivos, fortalecendo o acesso a informações, suporte e soluções aplicadas ao barramento blindado.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="tech-label mb-5 text-white/55">Fabricantes com experiência de campo</p>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" data-reveal="stagger">
              {siteConfig.manufacturers.map((m) => (
                <li key={m.name} className="group flex flex-col gap-3">
                  <div className="relative grid aspect-[3/2] place-items-center rounded-[6px] bg-white p-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
                    <div className="relative h-full w-full">
                      <Image src={m.logo} alt={`Logotipo ${m.name}`} fill sizes="(max-width: 640px) 45vw, 180px" className="object-contain" />
                    </div>
                  </div>
                  <span className="text-sm font-medium leading-tight text-white/85">
                    {m.name}
                    {m.group && <span className="block text-xs font-normal text-white/45">{m.group}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/55">
              Além do relacionamento técnico, a DMS já realizou montagem de barramentos de diferentes marcas, com características construtivas e especificações distintas.
            </p>
          </div>
        </div>
      </RevealScope>
    </section>
  );
}
