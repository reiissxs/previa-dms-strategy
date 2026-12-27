import { RevealScope, Lines } from "@/components/ui/RevealScope";
import { Button } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { ContactForm } from "./ContactForm";
import { siteConfig, getDirectContactHref, directContactLabel, hasWhatsApp } from "@/config/site";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function Contact() {
  const email = siteConfig.contact.email;
  return (
    <section id="contato" data-theme="light" aria-labelledby="contato-title" className="relative overflow-clip bg-gelo">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[20%] top-[-10%] h-[80%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(168,85,247,0.16),transparent)]" />
      <RevealScope className="container-dms relative py-[var(--section-y)]">
        <p className="eyebrow mb-8 text-roxo" data-reveal="fade">Contato</p>
        <h2 id="contato-title" className="headline max-w-[14ch] text-[length:var(--text-h1)] text-grafite">
          <Lines lines={["Vamos conectar", <span key="p">seu próximo <span className="text-roxo">projeto?</span></span>]} />
        </h2>
        <div className="mt-6 h-px w-full origin-left bg-grafite/15" data-reveal="grow" />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="max-w-[24rem] text-[length:var(--text-lead)] leading-relaxed text-grafite/70" data-reveal="fade">
              Converse com nossa equipe e solicite uma proposta para sua obra.
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal="fade">
              <Button href={getDirectContactHref()}>
                Falar com um especialista <Arrow />
              </Button>
              <Button href="#formulario" variant="ghost">
                Solicitar orçamento
              </Button>
            </div>

            <dl className="mt-14 space-y-6 border-t border-grafite/10 pt-8 text-sm" data-reveal="stagger">
              <div>
                <dt className="tech-label mb-2 text-grafite/60">Instagram</dt>
                <dd>
                  <a href={siteConfig.social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2 font-medium text-grafite">
                    <InstagramIcon size={16} /> {siteConfig.social.instagram.handle}
                  </a>
                </dd>
              </div>
              {hasWhatsApp && (
                <div>
                  <dt className="tech-label mb-2 text-grafite/60">WhatsApp</dt>
                  <dd>
                    <a href={getDirectContactHref()} target="_blank" rel="noopener noreferrer" className="link-line font-medium text-grafite">
                      {siteConfig.contact.phoneDisplay} ↗
                    </a>
                  </dd>
                </div>
              )}
              {email && (
                <div>
                  <dt className="tech-label mb-2 text-grafite/60">E-mail</dt>
                  <dd>
                    <a href={`mailto:${email}`} className="link-line font-medium text-grafite">{email}</a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="tech-label mb-2 text-grafite/60">Atendimento direto</dt>
                <dd className="text-grafite/60">Resposta pelo {directContactLabel} ou pelo canal informado no formulário.</dd>
              </div>
            </dl>
          </div>
          <div id="formulario" className="scroll-mt-28 lg:col-span-7 lg:col-start-6" data-reveal="fade">
            <ContactForm />
          </div>
        </div>
      </RevealScope>
    </section>
  );
}
