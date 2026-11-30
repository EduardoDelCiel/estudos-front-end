# 📚 Meus Estudos de Front-End

Este repositório reúne os projetos e exercícios de **Front-End** que fiz na **FIAP** em 2025, organizados na ordem em que aprendi: do primeiro formulário em HTML até um e-commerce com Bootstrap e JavaScript.

Os projetos vieram de três repositórios separados, foram copiados para cá **com o histórico de commits original**, revisados, e os bugs encontrados foram corrigidos. Cada pasta tem um README com o que aprendi e o que foi corrigido.

## 🗂️ Projetos

| # | Projeto | O que pratiquei | Tecnologias | Quando | Autoria |
| --- | --- | --- | --- | --- | --- |
| 01 | [**HTML Básico (Aula 03)**](01-html-basico/) | Formulários, imagens, links, `iframe` e HTML semântico | HTML | mar/2025 | Individual |
| 02 | [**Vinheria Agnello**](02-flexbox-vinheria-agnello/) | Layout com Flexbox, pseudo-classes e transformações | HTML · CSS | mai/2025 | Individual (Check-Point 03) |
| 03 | [**EcoBags**](03-ecobags-ecommerce/) | Site multipáginas com Bootstrap, filtros e formulário | HTML · CSS · Bootstrap · JS | set/2025 | Em dupla com [Henrique Guedes](https://github.com/HenriGuedes) |

Para ver todos os projetos no navegador, abra o [`index.html`](index.html) da raiz. É uma página inicial com links para cada um.

## 🧠 O que aprendi

### HTML
- Estrutura de um documento (`<!DOCTYPE>`, `<head>`, `<meta>`, `<title>`) e o atributo `lang`
- Formulários: `<form>`, `<fieldset>`, `<label for>` + `id`, `input` (text, radio, checkbox, range, email, tel), `<select>`, `<textarea>` e botões
- Imagens, links, links em imagens, `<iframe>` e vídeo do YouTube
- HTML semântico: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- **Caminhos relativos** (`img/`, `../`, `../../`)

### CSS
- Seletores, cores, `box-shadow`, `border-radius` e `z-index`
- **Flexbox:** `justify-content`, `align-items`, `gap`, `flex-wrap`, `flex: 1 1 250px`, `flex-shrink`
- Pseudo-classes (`:hover`, `::after`) com **transformações** (`scale`, `translateY`, `rotate`) e `transition`
- `position: fixed` × `sticky`
- **Variáveis CSS** (`:root { --primary: ... }`)
- **Media queries** para celular
- **Cascata:** a ordem dos arquivos CSS importa

### Bootstrap 5
- Grid responsivo (`container`, `row`, `col-sm/md/lg`)
- Componentes: navbar com menu hambúrguer, carrossel, cards, breadcrumb, formulários e paginação
- Classes utilitárias (`d-flex`, `mb-4`, `text-center`, `d-none`...)

### JavaScript
- Eventos (`addEventListener`) e seleção de elementos (`querySelectorAll`)
- Atributos `data-*` com `dataset`, `classList` e reordenação com `appendChild`
- Filtros e ordenação de uma lista de produtos
- `localStorage` para salvar dados no navegador
- Expressões regulares para máscara de telefone
- Validação de formulários (`required`, `checkValidity`)

### Git e GitHub
- Commits, branches e *merge*
- Trabalho em dupla no mesmo repositório (projeto 03)
- GitHub Pages para publicar o site

## 🗺️ Estrutura

```
.
├── index.html                     # página inicial com links para os projetos
├── 01-html-basico/                # Aula 03: HTML puro
├── 02-flexbox-vinheria-agnello/   # Check-Point 03: Flexbox
└── 03-ecobags-ecommerce/          # Projeto em dupla: Bootstrap + JS
```

## ▶️ Como rodar

Não precisa instalar nada: são sites estáticos.

1. Clone o repositório ou baixe o ZIP.
2. Abra o `index.html` da raiz no navegador (ou use a extensão **Live Server** do VS Code).

> O projeto 03 usa Bootstrap, Font Awesome e Google Fonts por CDN, então precisa de internet.

## 🔗 Repositórios originais

- [EduardoDelCiel/Aula03](https://github.com/EduardoDelCiel/Aula03)
- [EduardoDelCiel/checkpoint03-flexbox](https://github.com/EduardoDelCiel/checkpoint03-flexbox)
- [EduardoDelCiel/Front](https://github.com/EduardoDelCiel/Front)

## 👤 Autor

**Eduardo Duran Del Ciel** · [@EduardoDelCiel](https://github.com/EduardoDelCiel)
