# DMS Strategy — Website institucional

Site institucional da **DMS Strategy** (barramento blindado / Busway): experiência 3D controlada pelo scroll, design system próprio e formulário de orçamento com envio real.

## Stack
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis · Three.js + React Three Fiber + Drei · Lucide.

## Rodar localmente
```bash
npm install
cp .env.example .env.local   # preencha o que tiver
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
```

## Deploy na Vercel
1. Importe o repositório na Vercel (framework detectado automaticamente; `vercel.json` já define região `gru1`).
2. Cadastre as variáveis do `.env.example` em *Settings → Environment Variables*.
3. Defina `NEXT_PUBLIC_SITE_URL` com o domínio final (usado em canonical, sitemap, OG e JSON-LD).

> Nada foi publicado externamente.

## Onde editar
| O quê | Arquivo |
|---|---|
| Dados da empresa, navegação, clientes, links | `src/config/site.ts` |
| Serviços (textos, imagens) | `src/content/solutions.ts` |
| Obras / galeria (substituir pelas reais) | `src/content/projects.ts` |
| Tokens (cores, tipografia, easing, espaçamento) | `src/app/globals.css` (`@theme` e `:root`) |
| Vetores da marca | `src/components/brand/paths.ts`, `public/brand/*.svg` |
| Modelo 3D do barramento | `src/components/three/BuswayModel.tsx` |
| Roteiro de câmera do scroll | `src/components/three/BuswayScene.tsx` (`DESKTOP` / `MOBILE`) |
| Símbolo M 3D | `src/components/three/SymbolScene.tsx` |

## Estrutura
```
src/app/            layout (SEO, JSON-LD), page, api/contact, sitemap, robots, manifest, política de privacidade
src/components/
  brand/            Logo e Símbolo em SVG
  layout/           Header, MobileMenu, Preloader, Footer
  sections/         HeroExperience (hero + história 3D), About, Solutions, Works, ProjectViewer, Clients, Differentials, Contact, ContactForm
  three/            BuswayModel, BuswayScene, SymbolScene, materiais procedurais, ambiente de estúdio, callouts
  three/lab/        RenderLab — gera as imagens ilustrativas (só em dev: /render-lab?scene=corridor|joint|copper|riser|plant|hero)
  ui/               Button (magnético + preenchimento direcional), Arrow, RevealScope (reveals por scroll)
src/lib/            gsap, hooks, estado da história 3D, máscara/validação
```

## Formulário de contato
`POST /api/contact` valida no servidor (mesmas regras do cliente), possui honeypot e limite por IP. Envia por:
- **Resend** (`RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`), e/ou
- **Webhook** (`CONTACT_WEBHOOK_URL` — Make, Zapier, n8n, CRM), recebendo JSON.

Sem integração configurada, a API responde `503 not_configured` e o usuário vê uma mensagem honesta com atalho para o Instagram (ou WhatsApp, se configurado). **A confirmação só aparece após envio real.**

WhatsApp: defina `NEXT_PUBLIC_WHATSAPP_NUMBER` (só dígitos, com 55 + DDD). Sem ele, “Falar com um especialista” abre o Instagram oficial.

## Imagens
As fotos de Obras, Soluções, Empresa e Método são registros reais enviados pela DMS (`public/images/obras/`) e aparecem como “Registro de obra”, sem atribuição de obra quando não confirmada. Os textos de serviços, Método DMS, controle técnico, fabricantes, capacidade, histórico de obras, diferenciais e contatos vêm do portfólio institucional 2026. As renderizações 3D restantes (hero, vista explodida) seguem identificadas como ilustrativas.

## Informações comerciais pendentes
- [x] WhatsApp comercial e e-mail de contato (portfólio 2026; podem ser sobrescritos por variáveis de ambiente)
- [ ] Credenciais de envio (Resend) ou URL de webhook
- [ ] Domínio definitivo (`NEXT_PUBLIC_SITE_URL`)
- [x] Razão social (DMS Strategy Inovação & Qualidade Ltda.)
- [ ] CNPJ, endereço / região de atuação (rodapé, política de privacidade e JSON-LD)
- [ ] Nome e localização de cada obra nas fotos (hoje “Registro de campo”)
- [ ] Logotipos de MMA Instalações e Sanhidrel Engekit (hoje monogramas); logos dos demais vieram de prints do Instagram
- [ ] Revisão jurídica da Política de Privacidade (encarregado/DPO)
- [ ] Validação dos textos dos pilares e diferenciais pela empresa

Veja também `docs/RELATORIO-DE-TESTES.md` e `docs/DESIGN-SYSTEM.md`.
