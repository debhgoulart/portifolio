---
name: Deborah Goulart — Portfólio
description: Vitrine clara e organizada em Esmeralda & Ardósia para apresentação pessoal, projetos reais, stack técnica e contato.
colors:
  emerald-primary: "#059669"
  emerald-hover: "#047857"
  emerald-wash: "#ECFDF5"
  emerald-ink: "#065F46"
  sky-accent: "#0284C7"
  teal-accent: "#0D9488"
  slate-ground: "#F8FAFC"
  surface-white: "#FFFFFF"
  ink-primary: "#0F172A"
  ink-secondary: "#334155"
  ink-muted: "#475569"
  border-subtle: "#E2E8F0"
typography:
  display:
    fontFamily: "Vazirmatn, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.125rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Vazirmatn, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Vazirmatn, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "PT Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Vazirmatn, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.25
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
spacing:
  sm: "12px"
  md: "24px"
  lg: "40px"
  xl: "68px"
components:
  button-primary:
    backgroundColor: "{colors.emerald-primary}"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.emerald-hover}"
  button-secondary:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.sm}"
    padding: "10px 20px"
    height: "44px"
  project-card:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "20px 20px 22px"
  tag-pill:
    backgroundColor: "{colors.emerald-wash}"
    textColor: "{colors.emerald-ink}"
    rounded: "999px"
    padding: "4px 10px"
---

# Design System: Deborah Goulart — Portfólio

## Overview
**Creative North Star: "Esmeralda & Ardósia — Vitrine de Engenharia Luminosa"**

A linguagem visual do portfólio traduz rigor técnico de back-end e dados para uma superfície diurna, limpa e acolhedora. Uma faixa inicial em verde-esmeralda suave (`#ECFDF5` até `#F2FBF8`) ancora a identidade pessoal, a foto real e o acesso direto ao currículo em inglês, abrindo em seguida para um fundo neutro em branco-ardósia (`#F8FAFC`) onde os projetos reais aparecem em molduras coloridas sem ruído visual.

Rejeitamos intencionalmente fundos escuros com brilho neon, caixas excessivamente aninhadas, rótulos decorativos acima de títulos (*kickers*) e o formato longo de currículo tradicional.

**Key Characteristics:**
- Superfície diurna de alto contraste (`#0F172A` sobre `#F8FAFC` e `#ECFDF5`) com acento funcional único para ações primárias (`#059669`).
- Capturas reais dos sistemas emolduradas em estágios coloridos suaves (`#E6F7F1`, `#EAF2FB`, `#E7F6F6`) sem corte nas interfaces.
- Alinhamento estrito de bordas horizontais (`max-width: 1120px`) do cabeçalho ao rodapé.
- Tipografia auto-hospedada (`Vazirmatn` + `PT Sans`) para carregamento previsível e sem dependência externa.

## Colors
Uma paleta clara de alto contraste ancorada em ardósia profunda e verde-esmeralda, com azul-céu e teal reservados exclusivamente para diferenciação semântica entre projetos e grupos de stack.

### Primary
- **Emerald Primary** (`#059669`): Botão principal (`Baixar CV (EN)`), anel de foco por teclado (`:focus-visible`) e destaque de canais no hover.
- **Emerald Hover** (`#047857`): Estado hover do botão principal e links primários em cards.
- **Emerald Wash** (`#ECFDF5`): Fundo da faixa de abertura (hero), barra de navegação superior e caixa de resumo técnico no CREA-RJ.
- **Emerald Ink** (`#065F46`): Texto de pílulas e links sobre superfícies esmeralda suaves (mantendo contraste ≥ 4.5:1).

### Secondary
- **Sky Accent** (`#0284C7`) / **Sky Soft** (`#E0F2FE`): Estágio visual (`#EAF2FB`) e tags do projeto ChessLAN e grupo Dados & Bancos.
- **Teal Accent** (`#0D9488`) / **Teal Soft** (`#CCFBF1`): Estágio visual (`#E7F6F6`) e tags do projeto Atlas AI e grupo Front-end & Desktop.

### Neutral
- **Slate Ground** (`#F8FAFC`): Fundo geral da página nas seções de conteúdo.
- **Surface White** (`#FFFFFF`): Fundo de cards de projeto, painel de contato, grupos de stack e rodapé.
- **Ink Primary** (`#0F172A`): Títulos, subtítulo de cargo e textos principais.
- **Ink Secondary** (`#334155`) e **Ink Muted** (`#475569`): Descrições curtas, resumo de estágio e metadados secundários.
- **Border Subtle** (`#E2E8F0`): Divisores de seção e contornos de cards.

### Named Rules
**The Uncropped Proof Rule.** Nenhuma captura real de projeto deve ser recortada por `object-fit: cover` quando sua proporção diferir do palco colorido; os screenshots usam `object-fit: contain` dentro de uma janela branca de borda limpa para preservar logos, barras e controles originais.

## Typography
**Display / UI Font:** `Vazirmatn` (400–700, WOFF2 variável auto-hospedada) para nomes, títulos de seção, botões e tags. **Body Font:** `PT Sans` (400 e 700, WOFF2 auto-hospedada) para resumos de projeto e parágrafos de leitura confortável.

### Hierarchy
- **Display** (`700`, `clamp(2.25rem, 4.2vw, 3.125rem)`, `line-height: 1.08`, `-0.025em`): Nome `Deborah Goulart` no hero.
- **Headline** (`700`, `clamp(1.5rem, 2.2vw, 1.875rem)`, `line-height: 1.2`, `-0.02em`): Títulos de seção (`Projetos`, `Stack & Habilidades`, `Contato`).
- **Title** (`700`, `1.1875rem`, `line-height: 1.25`): Títulos dos cards de projeto (`FinAI Dashboard`, `ChessLAN`, `Atlas AI`).
- **Body** (`400`, `1rem`, `line-height: 1.6`): Parágrafos de resumo com medida máxima de `60–82ch`.
- **Label** (`500`, `0.8125rem`, `line-height: 1.25`): Pílulas de tecnologias e chips de stack.

## Layout
Grade centralizada em `.container` (`max-width: 1120px`, padding lateral `clamp(1.25rem, 4vw, 2.5rem)`), mantendo alinhamento exato de bordas esquerda e direita em todas as seções. No desktop (`> 980px`), os 3 projetos formam grade de 3 colunas e a stack forma 4 colunas; em tablet (`640px–980px`), projetos mudam para cards horizontais em coluna única (sem células órfãs) e stack usa 2 colunas; no mobile (`< 640px`), tudo empilha em 1 coluna com menu superior colapsável.

## Elevation & Depth
Elevação contida por bordas sutis (`1px solid #E2E8F0`) e sombras ambientais suaves apenas nos cards principais e na moldura do retrato.

**Shadow Vocabulary:**
- `shadow-card`: `0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -8px rgba(15, 23, 42, 0.06)` — aplicada em `.project-card` e `.contact-panel`.
- `shadow-portrait`: `0 12px 32px -12px rgba(5, 150, 105, 0.22), 0 4px 12px rgba(15, 23, 42, 0.06)` — aplicada na moldura da foto de perfil.

## Shapes
Cantos suavemente arredondados em escala crescente por hierarquia de bloco: botões e links (`8px`), caixas de stack (`12px`), cards principais (`16px`), moldura do retrato (`24px` no desktop, `16px` no mobile) e pílulas de tecnologia (`999px`). Sem bordas decorativas unilaterais ou recortes geométricos orgânicos.

## Components
- **Primary & Secondary Buttons (`.btn-primary`, `.btn-secondary`):** Altura mínima `44px`, cantos de `8px`, padding `10px 20px`. Primário sólido `#059669` com texto branco (`#047857` no hover); secundário branco com borda `#CBD5E1`. Ambos respondem com `translateY(1px)` no `:active` e anel `#059669` no `:focus-visible`.
- **Project Card (`.project-card`):** Topo em palco colorido (`#E6F7F1`, `#EAF2FB` ou `#E7F6F6`) contendo a captura real inteira em janela branca, seguido por título, descrição objetiva, pílulas tonais e links de ação com área clicável mínima de `44px`. No hover, eleva `-2px` e aplica escala `1.025` na imagem.
- **Skill Group (`.skill-group`):** Bloco plano branco com borda `#E2E8F0`, marcador circular colorido alinhado à primeira linha do título e lista de chips em `#F8FAFC`.
- **Contact Channel (`.channel-link`):** Cartão clicável de linha inteira (`min-height: 52px`) com rótulo, valor e seta direcional, alternando para fundo `#ECFDF5` e borda `#059669` no hover.

## Do's and Don'ts
### Do:
- **Do** manter todos os alvos interativos (botões, links, hambúrguer) com altura mínima de `44px` e `scroll-margin-top: 84px` nas âncoras por causa do cabeçalho fixo.
- **Do** preservar o uso de fontes auto-hospedadas (`public/fonts/`) e imagens reais com proveniência embutida (`public/images/`).
- **Do** manter descrições de projetos curtas e ancoradas em entregas verificáveis.

### Don't:
- **Don't** adicionar *kickers*/*eyebrows* acima de títulos de seção nem numeração `01/02/03` nas seções.
- **Don't** usar texto com gradiente, vidro fosco decorativo (`backdrop-filter`) no cabeçalho ou emojis no lugar de ícones SVG.
- **Don't** replicar o conteúdo completo do currículo dentro da página.
