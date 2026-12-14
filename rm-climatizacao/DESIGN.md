---
version: alpha
name: RM Climatização — Ar Leve
description: Tema claro, azul predominante, tipografia condensada em itálico inspirada nos posts da marca.
colors:
  navy: "#0A2463"
  primary: "#1457D9"
  primary-strong: "#0D3FA8"
  sky: "#2BA3F0"
  ice: "#EEF6FF"
  ice-strong: "#DCEBFF"
  surface: "#FFFFFF"
  ink: "#0B1A3A"
  ink-muted: "#4A5B7A"
  line: "#D3E2F7"
  whatsapp: "#13874A"
typography:
  display:
    fontFamily: Barlow Condensed
    fontWeight: 800
    fontStyle: italic
    textTransform: uppercase
    lineHeight: 0.95
    letterSpacing: -0.01em
  heading:
    fontFamily: Barlow
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: Barlow
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  script:
    fontFamily: Kaushan Script
    fontWeight: 400
rounded:
  sm: 10px
  md: 18px
  lg: 28px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 112px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
  button-whatsapp:
    backgroundColor: "{colors.whatsapp}"
    textColor: "{colors.surface}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
---

# RM Climatização — Design Spec

## Referências

As referências de design, estilos, letras e cores estão em imagens na pasta 'assets/references/' desse projeto.
Considere que as imagens de referência são de posts da empresa no Instagram e que são gerados por IA, logo utilize-os apenas como referência de estilo, cores e fontes. Pois o design em si é tosco.
Considere a temática de "Serviços de Climatização", ou seja, tudo relacionado a ar-condicionado, como limpeza, instalação e venda.

## Cores

As cores principais são: Azul e Branco.
O azul deve ser predominante em todo o design. Mas o tema deve ser claro, ou seja, sem fundo escuro ou containers com muito azul de fundo.
Considere que a logo tem a letra azul escura, ou seja, não pode ser colocado sobre um fundo azul escuro.

## Informações gerais da empresa

SERVIÇOS:

- Instalação de ar-condicionado
- Manutenção preventiva e corretiva
- Limpeza e higienização de ar-condicionado

INSTAGRAM:

- @rmclimatizacao

TELEFONE WHATSAPP:

- (84) 99834-4370
- https://wa.me/5584998344370

---

## Overview

"Ar Leve": fundo branco e gelo, azul como cor dominante em tipografia, ícones, bordas e botões. A energia dos posts (títulos condensados, pesados e em itálico, além de um toque manuscrito) foi traduzida para um layout limpo e confiável. O movimento faz alusão a fluxo de ar: linhas suaves que deslizam e entradas em cascata.

## Colors

- **Navy (`navy`)**: tom da logo; títulos principais e texto de destaque.
- **Primary (`primary`)**: azul de ação; botões, links, ícones.
- **Sky (`sky`)**: azul-celeste de apoio; detalhes, linhas de ar, gradientes de texto.
- **Ice (`ice` / `ice-strong`)**: fundos de seção e superfícies suaves. Nunca usar blocos grandes de azul sólido.
- **WhatsApp (`whatsapp`)**: verde escurecido (contraste AA com texto branco), apenas para CTAs de WhatsApp.

## Typography

- **Barlow Condensed 800 Italic, caixa-alta**: títulos de seção e números grandes (eco dos posts).
- **Barlow**: textos e subtítulos.
- **Kaushan Script**: no máximo uma palavra de destaque por bloco (ex.: "nossa missão").

## Layout

Container de 1200px. Hero assimétrico com imagem inclinada e selos flutuantes. Serviços em lista numerada com introdução fixa (sticky), sem a grade padrão de três cartões. Ritmo vertical de seções em `3xl`.

## Elevation & Depth

Sombras azuladas suaves (`rgba(20, 87, 217, .12)`), molduras com borda `line` e imagens sobrepostas.

## Shapes

Raio generoso (`lg` 28px) em cartões e imagens, botões em pílula, inspirados nos selos arredondados dos posts.

## Components

Botão primário (azul), botão WhatsApp (verde), cartões brancos com borda, chips com ícone, faixa contínua (marquee) com os serviços, botão flutuante de WhatsApp.

## Do's and Don'ts

- ✅ Logo sempre sobre fundo branco ou claro.
- ✅ Usar apenas informações presentes nas referências.
- ❌ Sem fundos escuros, sem roxo, sem glassmorphism.
- ❌ Sem preços promocionais fixos (as promoções das referências são temporárias).
