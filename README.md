# NODRA Platform — Design System

Biblioteca de componentes React da plataforma SaaS de Dados & IA da NODRA.
Fonte única de verdade para gerar qualquer tela nova do produto (dashboards,
listas, formulários, workspace de IA).

Documentação visual completa (todas as pranchas, specs e exemplos): ver o
artifact **NODRA Platform** publicado no projeto. Este README resume as
regras que o código aqui implementa.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173 — galeria viva de todos os componentes
npm run build    # build de produção
```

## Stack

- **React 19 + TypeScript**
- **Tailwind CSS v4** — tokens definidos em `src/index.css` via `@theme` (cor, tipografia, raio, sombra, motion). Nada de valores soltos: toda classe usada nos componentes referencia um token.
- **clsx** para composição condicional de classes.

## Filosofia

1. **Hierarquia antes de decoração** — nenhum elemento visual compete com um dado real.
2. **Assimetria controlada** — o grid pode ser quebrado deliberadamente, contanto que a leitura permaneça óbvia.
3. **Contraste funcional** — cor comunica ação e estado, nunca decoração. Lima é sempre ação primária; roxo é sempre IA.
4. **Silêncio como recurso** — ~90% da interface é neutra; a cor aparece só onde importa.
5. **IA nativa, não anexada** — componentes de IA herdam a mesma tipografia, espaçamento e voz do resto do produto.

## Cor

| Token | Hex | Uso |
|---|---|---|
| `lime` | `#C6FF00` | ação primária, foco, indicador ativo |
| `purple` | `#7A2BFF` | **reservado para IA** — nunca decorativo em outro contexto |
| `petroleum` | `#0E2A2B` | superfícies estruturais escuras |
| `success` / `warning` / `error` / `info` | `#35D07F` / `#E8A33D` / `#FF4D6D` / `#B39DFF` | estado de dado, não ação |

Neutros: rampa quente (viés creme) de `neutral-0` a `neutral-950` — nunca cinza puro.
Modo escuro (`bg-primary #0B0D0E`) é o padrão do produto.

**Regra de ouro:** borda ou ícone roxo em qualquer componente = conteúdo ou ação
originada por IA. Sem exceção. É assim que o usuário aprende a confiar no sinal.

## Tipografia

- **Archivo** (display) — títulos, números de KPI, momentos de marca.
- **Space Grotesk** (body) — UI, formulários, corpo de texto.
- **JetBrains Mono** (mono) — dados, IDs, metadados, código. Escolhida por
  tabulares nítidos e caracteres não ambíguos (`0`/`O`, `1`/`l`/`I`).

## Espaçamento & raio

Base 4px — usa a escala numérica padrão do Tailwind diretamente (`p-4` = 16px etc).
Raio: `sm` 4px (inputs, badges) · `md` 8px (cards, botões) · `lg` 12px (modais) ·
`xl` 20px (composer de IA). O raio segue a profundidade de aninhamento — um
contêiner externo tem raio ≥ ao dos elementos internos, nunca dois degraus de
diferença entre irmãos diretos.

## Estrutura

```
src/
  index.css              tokens (@theme) + estilos base
  components/
    Symbol.tsx            o mark oficial (4 nós + centro), parametrizável
    Button.tsx             primary·secondary·tertiary·ghost·destructive·ai
    IconButton.tsx
    Badge.tsx               + StatusDot (tabelas densas)
    Alert.tsx               + Toast
    Field.tsx               Input·Textarea·Select·Checkbox·Radio·Switch
    Card.tsx                + KpiCard
    Table.tsx                DataTable com densidade configurável
    Nav.tsx                  Sidebar·NavItem·Tabs·Breadcrumb·Pagination
    ai/
      PromptComposer.tsx     + SuggestedPrompt
      AIResponse.tsx          + Cite, ThinkingDots
  App.tsx                  galeria viva — renderiza todos os componentes
```

## Regras que o código força

- Nenhum ícone isolado sem `aria-label`.
- Todo botão perde 40% de opacidade e desativa interação quando `disabled`.
- `KpiCard.trend.positive` descreve se o número subir é bom — não a direção
  da seta. Não hardcode "para cima = verde".
- `Card` só recebe a sombra offset de assinatura (`featured`) — reserve para
  no máximo 1 elemento em destaque por tela.
- `Symbol` nunca deve ser recolorido fora de um par bg/fg já usado no
  sistema (lima/ink, ink/lima, petróleo/creme, roxo/creme).

## Acessibilidade

- Contraste alvo WCAG 2.2 AA. Creme sobre ink ≈17.8:1 · lima sobre ink ≈15.9:1 ·
  roxo sobre ink ≈4.9:1 (usar só em texto ≥19px negrito, ou `purple-soft` no corpo).
- Foco visível sempre: anel de 2px lima, offset 2px (`focus-visible`).
- Alvo de toque mínimo 44×44px em contextos touch.
- Toda animação decorativa respeita `prefers-reduced-motion`.
