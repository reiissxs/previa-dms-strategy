# Design system — DMS Strategy

Tokens em `src/app/globals.css` (Tailwind 4 `@theme`), disponíveis como classes (`bg-roxo`, `text-grafite`, …).

## Cores
| Token | Hex | Uso |
|---|---|---|
| `roxo` | #752CB9 | CTA, destaques, linhas ativas (~10%) |
| `roxo-profundo` | #481578 | Profundidade, luz ambiente |
| `violeta` | #A855F7 | Luz, índices, foco |
| `grafite` | #0F0C13 | Texto, seções escuras |
| `preto` | #08070B | Fundos profundos, rodapé |
| `titanio` | #A3AEB9 | Metais, detalhes |
| `gelo` | #F3F0F8 | Fundo claro principal |
| `branco` | #FFFFFF | Superfícies |

Distribuição: claros (gelo/branco) ≈ 55%, escuros ≈ 30%, roxo ≈ 10%, metal/luz ≈ 5%.

## Tipografia
Sora 400/500/600/700 (principal) e Inter 400/500 (rótulos técnicos `.tech-label`).
Escala fluida com `clamp()`: `--text-display`, `--text-h1`, `--text-h2`, `--text-h3`, `--text-lead`. Títulos: `.headline` (peso 600, tracking −0,035em, line-height 0,98).

## Espaçamento e forma
`--gutter` (margem lateral fluida), `--section-y` (ritmo vertical), raios `--radius-sm/md/lg`. Cantos retos em imagens (4px), pílulas apenas em botões.

## Motion
| Tipo | Duração | Curva |
|---|---|---|
| Microinterações | 180–350 ms (`--dur-micro`) | `--ease-out-expo` |
| Revelações | 600–1000 ms (`--dur-reveal`) | `expo.out` |
| Transições cinematográficas | 1000–1500 ms (`--dur-cine`) | `--ease-in-out-quart` |

Reveals declarativos via `RevealScope` + `data-reveal="lines|fade|clip|grow|stagger"` e `data-parallax`. Tudo respeita `prefers-reduced-motion`.

## Componentes
`Button` (variants `primary`, `primary-dark`, `ghost`, `ghost-light`; tamanhos `md`/`sm`; efeito magnético e preenchimento direcional), `Arrow` (seta com troca animada), `Logo`, `Symbol`, `Lines` (título em linhas mascaradas), campos `.field` com label flutuante e estados de erro/válido.
