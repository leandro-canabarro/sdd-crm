# Design

<!-- Mode: Operate. Source of truth for every participant. Tokens live in frontend/src/ui/tokens.css. -->

## Intent

Mesa de trabalho comercial, usada de dia, em desktop, por quem alterna entre pedidos e propostas. A interface é calma, densa o bastante para escanear e sem ornamento. A identidade está nos detalhes: números tabulares, estados com rótulo e texto, foco visível.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#f6f5f2` | Fundo da página (cinza quente) |
| `--color-surface` | `#ffffff` | Painéis |
| `--color-ink` | `#1d2430` | Texto principal (≥ 14:1 sobre surface) |
| `--color-ink-muted` | `#4f5a6b` | Texto secundário (≥ 6:1) |
| `--color-line` | `#d9d6ce` | Bordas e divisores |
| `--color-accent` | `#0b5d56` | Ação primária (teal profundo, 7:1 com branco) |
| `--color-accent-hover` | `#084a44` | Hover da ação primária |
| `--color-focus` | `#b45309` | Anel de foco |
| `--color-info/success/warning/danger` | pares fundo + texto | Badge e Alert |
| `--space-1…6` | 4 · 8 · 12 · 16 · 24 · 40 px | Ritmo vertical |
| `--radius` | 8px | Controles e painéis |
| `--font-ui` | pilha do sistema | Texto e títulos |

Cor nunca é o único sinal: todo estado tem rótulo textual.

## Typography

Escala: 13 (apoio) · 15 (corpo) · 18 (título de painel) · 28 (título da página). Pesos 400, 600. Medida máxima de texto corrido: 68ch. Números com `font-variant-numeric: tabular-nums`.

## Components (`frontend/src/ui`)

Abra `/?preview=ui` no servidor do frontend para consultar a composição em
`frontend/src/ui/UiReference.tsx`. Ela é uma demonstração somente leitura,
com dados fictícios, erro por campo, texto longo, estados e valores extremos.
Não grava dados, não chama a API comercial e não substitui a implementação das etapas.

| Componente | Responsabilidade |
|---|---|
| `AppShell` | Cabeçalho da marca e `<main>` com largura máxima |
| `Panel` | Seção ou `article` com título, ações e corpo; sem aninhar |
| `Button` | `primary`, `secondary`, `danger`; `busy` desabilita e anuncia |
| `Field`, `TextInput`, `SelectInput`, `TextArea` | Rótulo visível associado, dica e erro por campo |
| `DataList`, `DataItem` | `ul/li` semânticos com título, detalhe e meta |
| `StatusBadge` | Rascunho, Enviado, Aprovado, Recusado, Expirado |
| `Alert` | `role="alert"` para erro, `role="status"` para informação |
| `EmptyState` | Mensagem e próxima ação quando não há dados |
| `Money` | BRL a partir de centavos, formatação `pt-BR` |
| `Grid` | Uma coluna; com `split`, formulário e lista lado a lado no desktop |

Regras: telas compõem estes componentes e não criam CSS paralelo; novo componente exige entrada em `.specs/NNN/design.md`. Sem cartões dentro de cartões, sem gradientes, sem sombras decorativas; a elevação é só borda de 1px.
Use `ui-actions` para agrupar ações e badges com quebra de linha e `ui-link`
para links. Controles têm altura mínima de 44px; inputs usam 16px para evitar
zoom automático no celular. Rótulos de apoio mantêm a escala definida.

## Responsive

Uma coluna abaixo de 960px; duas colunas (formulário + lista) a partir de 960px.
Painéis e listas podem encolher; emails e descrições longas quebram linha sem
esconder conteúdo. Erros e estados permanecem visíveis em 320px e 390px.
