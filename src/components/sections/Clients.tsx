import { siteConfig } from "@/config/site";
import { RevealScope, Lines } from "@/components/ui/RevealScope";

export function Clients() {
  return (
    <section data-theme="light" aria-labelledby="clientes-title" className="relative bg-branco">
      <RevealScope className="container-dms py-[var(--section-y)]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-8 text-roxo" data-reveal="fade">Clientes</p>
            <h2 id="clientes-title" className="headline text-[length:var(--text-h2)] text-grafite">
              <Lines lines={["Empresas que", "confiam na", <span key="d" className="text-roxo">DMS Strategy.</span>]} />
            </h2>
          </div>
          <ul className="grid self-end sm:grid-cols-2 lg:col-span-6 lg:col-start-7" data-reveal="stagger">
            {siteConfig.clients.map((c, i) => (
              <li key={c.name} className="group relative border-t border-grafite/10 sm:[&:nth-child(2)]:border-l">
                <div className="flex aspect-[2/1] flex-col justify-between p-6 sm:aspect-[5/3] md:p-8">
                  <span className="tech-label text-grafite/60">Cliente {String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`block font-semibold leading-none text-grafite/50 grayscale transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:text-grafite group-hover:grayscale-0 ${
                      c.wordmark.length <= 4 ? "text-[clamp(3rem,2rem+4vw,5.5rem)] tracking-[-0.02em]" : "text-[clamp(2.2rem,1.4rem+2.8vw,4rem)] tracking-[-0.045em]"
                    }`}
                  >
                    {c.wordmark}
                  </span>
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-0 bg-roxo transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-xs text-grafite/60 lg:text-right" data-reveal="fade">
          Nomes apresentados em composição tipográfica. Logotipos oficiais poderão ser aplicados mediante autorização.
        </p>
      </RevealScope>
    </section>
  );
}
