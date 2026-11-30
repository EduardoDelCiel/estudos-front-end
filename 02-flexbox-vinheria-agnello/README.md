# 02 · Vinheria Agnello: Flexbox e Transformações 🍷

Check-Point 03 de Front-End (FIAP, maio de 2025), feito individualmente. Página de uma vinheria fictícia, a **Vinheria Agnello**, para praticar **layout com Flexbox**, **pseudo-classes** e **transformações CSS**.

> Projeto original: [EduardoDelCiel/checkpoint03-flexbox](https://github.com/EduardoDelCiel/checkpoint03-flexbox)

## 📂 Estrutura

```
02-flexbox-vinheria-agnello/
├── index.html          # página única
├── CSS/
│   └── flex-style.css  # todo o estilo da página
└── assets/imgs/        # logo e foto do vinho
```

## 🎯 Requisitos do checkpoint

- ✅ Página única `index.html` com CSS separado (`flex-style.css`)
- ✅ Layout com **Flexbox** (cabeçalho, menu e seção de destaque)
- ✅ Pelo menos **2 pseudo-classes** (`:hover` no menu, nas caixas e na imagem)
- ✅ Pelo menos **2 transformações** (`scale()` nas caixas e na imagem)

## ✨ O que tem na página

- Cabeçalho com logo e **menu horizontal** em Flexbox, sublinhado no `:hover`
- Seção **"Quem somos"** que cresce (`scale`), muda de cor e ganha sombra no `:hover`
- Card **"Vinho em Destaque"** lado a lado com a foto, com zoom suave via `transition`
- **Novo:** seção **"Serviços"** com cards em `flex-wrap` que sobem e giram levemente (`translateY` + `rotate`) no `:hover`
- **Novo:** rodapé de **Contato**, com os links do menu levando a cada seção

## 🧠 O que aprendi

- `display: flex` com `justify-content`, `align-items`, `gap` e `flex-wrap`
- A propriedade abreviada `flex: 1 1 250px` (crescer, encolher e tamanho base)
- `flex-shrink: 0` para impedir que um item encolha
- Pseudo-classe `:hover` combinada com `transform` (`scale`, `translateY`, `rotate`)
- `transition` e `transition-delay` para animar a mudança de forma suave
- `box-shadow`, `border-radius` e `z-index`
- `position: fixed` × `position: sticky` (ver correções abaixo)
- `@media` para adaptar o layout ao celular

## 🛠️ Correções feitas nesta versão

| Problema | Correção |
| --- | --- |
| No celular a foto do vinho (que não encolhe) estourava a largura da tela | `@media` empilha texto e imagem e limita a imagem a `100%` |
| O cabeçalho era `position: fixed` com `padding-top: 120px` no `body`: quando o menu quebrava de linha, o cabeçalho cobria o conteúdo | Trocado por `position: sticky`, que fica no topo sem cobrir nada |
| Os links do menu eram todos `#` | Agora levam para Início, Sobre, Serviços e Contato com rolagem suave |
| A imagem `vinho_1.png` pesava **1,9 MB** | Convertida para `vinho_1.jpg` (≈55 KB) sem perda visível |
| `alt="vinho_1"` e título da aba "CP3 Front end" | `alt` descritivo, título "Vinheria Agnello" e favicon |

## ▶️ Como abrir

Abra o `index.html` no navegador (ou use a extensão *Live Server* do VS Code).

## 👤 Desenvolvedor

**Eduardo Duran Del Ciel** ([@EduardoDelCiel](https://github.com/EduardoDelCiel))
