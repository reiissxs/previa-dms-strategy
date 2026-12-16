# Relatório de testes

Ambiente: container Linux, Chromium (Playwright) com WebGL por software (SwiftShader), build de produção (`next build` + `next start`).

## Build e tipos
- `tsc --noEmit`: sem erros.
- `next build`: sucesso. Página inicial: 80 kB de JS próprio (183 kB First Load); Three.js carregado sob demanda (dynamic import) após o navegador ficar ocioso.

## Lighthouse (produção, local)
| Perfil | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile | 96 | 97 → corrigido* | 96 → corrigido** | 100 | 2,8 s | 0 | 80 ms |
| Desktop | 100 | 97 → corrigido* | 96 → corrigido** | 100 | 0,6 s | 0 | 0 ms |

\* Contraste de textos secundários elevado e nome acessível dos cards de obras ajustado após a medição.
\** O erro de console era de um servidor antigo servindo chunks desatualizados durante o teste; não ocorre no build atual (verificado: nenhuma resposta 4xx de assets).

Observação: o WebGL roda em CPU neste container; em dispositivos com GPU a cena 3D é substancialmente mais leve.

## Responsividade (capturas analisadas)
360, 390, 430, 768, 1024, 1440 e 1920 px — hero, 5 etapas da experiência 3D, empresa, soluções (lista / accordion), obras (carrossel por scroll / swipe com snap), clientes, diferenciais (M 3D), contato e rodapé. Correções feitas durante os testes: títulos das etapas 2/4/5 (conflito CSS×GSAP), estouro horizontal do accordion no mobile, botões visíveis indevidamente no header mobile (camada CSS), sobreposição do modelo com os CTAs no mobile, enquadramento de câmera.

## Funcional
- Abertura: executa só na 1ª visita da sessão (≈1,5 s), não bloqueia ponteiro nem aguarda o 3D.
- Header: muda contraste por seção (claro/escuro), destaca a seção atual, compacta ao rolar; menu fullscreen mobile com Esc, foco preso e bloqueio de scroll.
- Experiência 3D: progresso sincronizado (scrub), reversível, sem pin-spacer (sticky), botão “Pular apresentação”, fallback em imagem sem WebGL.
- Galeria: abre em fullscreen, setas, teclado (← → Esc) e swipe; fecha devolvendo o foco.
- Formulário: validação por campo, máscara `(11) 98765-4321`, estados de carregamento/erro/sucesso. Teste ponta a ponta com webhook local: payload recebido corretamente. Sem integração: mensagem `not_configured` com alternativa pelo Instagram.
- API: validação server-side (422), honeypot e rate limit.
- SEO: `robots.txt`, `sitemap.xml`, `manifest`, Open Graph (1200×630), JSON-LD Organization (somente dados confirmados), favicon SVG + apple-icon.

## Não testado aqui
Navegadores reais iOS/Android e Safari; desempenho em GPU real; envio via Resend (requer chave).
