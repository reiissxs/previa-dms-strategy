import Image from "next/image";
import { siteConfig } from "@/config/site";
import { RevealScope, Lines } from "@/components/ui/RevealScope";

/** Esteira contínua com os clientes e parceiros da DMS Strategy. */
export function Clients() {
  // repetido para que cada grupo seja mais largo que telas grandes (sem vão na emenda)
  const list = siteConfig.clients.length >= 10 ? [...siteConfig.clients] : [...siteConfig.clients, ...siteConfig.clients];
  const Track = ({ hidden = false }: { hidden?: boolean }) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {list.map((c, i) => (
        <li key={`${c.name}-${i}`} className="flex w-[9.5rem] shrink-0 flex-col items-center gap-4 text-center md:w-[12rem]">
          <span className="relative block size-20 overflow-hidden rounded-full shadow-[0_10px_30px_-12px_rgba(15,12,19,0.35)] ring-1 ring-grafite/10 md:size-28">
            {c.logo ? (
              <Image src={c.logo} alt={hidden || i >= siteConfig.clients.length ? "" : `Logotipo ${c.name}`} fill sizes="112px" className="object-cover" />
            ) : (
              <span aria-hidden="true" className="grid size-full place-items-center bg-[radial-gradient(circle_at_30%_25%,#8b3fd1,#481578)] text-lg font-bold tracking-[-0.02em] text-white md:text-2xl">
                {c.monogram}
              </span>
            )}
          </span>
          <span className="text-sm font-medium leading-tight text-grafite/80 md:text-base">{c.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section id="clientes" data-theme="light" aria-labelledby="clientes-title" className="relative overflow-hidden bg-branco">
      <RevealScope className="container-dms pt-[var(--section-y)]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-8 text-roxo" data-reveal="fade">Clientes e parceiros</p>
            <h2 id="clientes-title" className="headline text-[length:var(--text-h2)] text-grafite">
              <Lines lines={["Empresas que confiam", <span key="d" className="text-roxo">na DMS Strategy.</span>]} />
            </h2>
          </div>
          <p className="max-w-sm text-grafite/70 md:text-right" data-reveal="fade">
            Construtoras e empresas de engenharia que contam com a DMS em seus projetos.
          </p>
        </div>
      </RevealScope>

      <div className="marquee relative mt-14 pb-[var(--section-y)] md:mt-20" role="region" aria-label="Clientes e parceiros da DMS Strategy">
        <div className="marquee-track">
          <Track />
          <Track hidden />
        </div>
      </div>
    </section>
  );
}
