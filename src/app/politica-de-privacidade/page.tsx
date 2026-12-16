import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a DMS Strategy trata os dados enviados pelo formulário de contato do site.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function Privacy() {
  return (
    <main id="conteudo" className="min-h-screen bg-gelo">
      <div className="container-dms max-w-3xl py-12 md:py-20">
        <Link href="/" aria-label="Voltar ao início" className="inline-block">
          <Logo className="h-9 w-auto" />
        </Link>
        <h1 className="headline mt-16 text-[length:var(--text-h2)]">Política de privacidade</h1>
        <p className="mt-4 text-sm text-grafite/60">
          {/* PENDENTE: revisar com o responsável jurídico e incluir razão social, CNPJ e contato do encarregado (DPO). */}
          Documento-base. Sujeito a revisão jurídica da empresa.
        </p>
        <div className="mt-12 space-y-8 leading-relaxed text-grafite/75 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-grafite">
          <section>
            <h2>1. Dados coletados</h2>
            <p>Pelo formulário de orçamento coletamos: nome, empresa, telefone/WhatsApp, e-mail, cidade/estado, serviço de interesse e a descrição do projeto informada por você.</p>
          </section>
          <section>
            <h2>2. Finalidade</h2>
            <p>Os dados são utilizados exclusivamente para responder à sua solicitação, elaborar propostas comerciais e manter contato sobre o projeto informado, com base no art. 7º, V, da Lei nº 13.709/2018 (LGPD).</p>
          </section>
          <section>
            <h2>3. Compartilhamento</h2>
            <p>Não vendemos nem compartilhamos seus dados para fins de marketing de terceiros. Eles podem ser processados por provedores de infraestrutura necessários ao funcionamento do site e ao envio de mensagens.</p>
          </section>
          <section>
            <h2>4. Cookies e armazenamento local</h2>
            <p>O site não utiliza cookies de rastreamento. Utilizamos apenas armazenamento de sessão do navegador para lembrar que a animação de abertura já foi exibida.</p>
          </section>
          <section>
            <h2>5. Seus direitos</h2>
            <p>
              Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelos nossos canais oficiais, incluindo o Instagram{" "}
              <a className="text-roxo underline underline-offset-2" href={siteConfig.social.instagram.url} target="_blank" rel="noopener noreferrer">
                {siteConfig.social.instagram.handle}
              </a>
              .
            </p>
          </section>
        </div>
        <Link href="/" className="btn btn-primary mt-16">Voltar ao site</Link>
      </div>
    </main>
  );
}
