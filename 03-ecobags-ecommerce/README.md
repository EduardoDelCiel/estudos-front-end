# 03 · EcoBags: E-commerce Sustentável 🌿

Site de uma loja fictícia de **eco bags e acessórios sustentáveis**, feito **em dupla** na disciplina de Front-End (FIAP, setembro de 2025) com **HTML, CSS, Bootstrap 5 e JavaScript**.

> Projeto original: [EduardoDelCiel/Front](https://github.com/EduardoDelCiel/Front)

## 👥 Desenvolvido em dupla

| Desenvolvedor | GitHub | O que fez |
| --- | --- | --- |
| **Eduardo Duran Del Ciel** | [@EduardoDelCiel](https://github.com/EduardoDelCiel) | Estrutura inicial com Bootstrap, página **Sobre** (detalhes dos produtos), página de **Produtos**, página de **Contato**, ligação entre as páginas e README |
| **Henrique Guedes Silvestre** | [@HenriGuedes](https://github.com/HenriGuedes) | **Página inicial** (carrossel de promoções e produtos em destaque, com o `index.css`) e padronização do **menu de navegação** em todas as páginas |

🙏 Créditos ao **Henrique Guedes** pela parceria neste projeto. Os commits originais dele foram mantidos no histórico deste repositório.

## 📂 Estrutura

```
03-ecobags-ecommerce/
├── index.html              # página inicial (carrossel + destaques)
└── src/
    ├── pages/
    │   ├── produtos.html   # catálogo com filtros, ordenação e carrinho
    │   ├── sobre.html      # detalhes dos produtos e sustentabilidade
    │   └── contato.html    # informações e formulário de contato
    ├── style/
    │   ├── global.css      # cores, fontes, navbar e rodapé (usado em todas as páginas)
    │   ├── index.css       # página inicial
    │   ├── categorias.css  # página de produtos
    │   ├── detalhe.css     # página sobre
    │   └── contato.css     # página de contato
    ├── js/
    │   └── carrinho.js     # contador do carrinho compartilhado entre as páginas
    └── assets/             # imagens
```

## 🎨 Design

- **Cores:** paleta verde (`#2c5530`, `#4a7c59`, `#8fb996`) definida em variáveis CSS no `:root`
- **Fontes:** Montserrat (títulos) e Poppins (texto), pelo Google Fonts
- **Ícones:** Font Awesome 6
- **Layout:** responsivo, com o grid e os componentes do Bootstrap (navbar, carrossel, cards, breadcrumb, formulários e paginação)

## ⚡ Funcionalidades

- Menu responsivo que vira "hambúrguer" no celular
- Carrossel de promoções na página inicial
- **Filtros de produtos** por preço, tipo e marca, com contador de resultados
- **Ordenação** por preço (menor/maior) e por nome
- **Carrinho**: o botão "Adicionar ao Carrinho" soma no contador do menu, que fica salvo ao trocar de página
- Formulário de contato com validação e **máscara de telefone** (fixo e celular)

## 🧠 O que aprendi

- **Bootstrap 5:** grid (`row`, `col-*` e breakpoints `sm`/`md`/`lg`), utilitários (`d-flex`, `mb-4`, `text-center`...) e componentes prontos
- **Variáveis CSS** (`--primary`) para manter as mesmas cores em todas as páginas
- **Cascata do CSS:** o arquivo carregado por último ganha. O CSS do projeto precisa vir **depois** do Bootstrap
- **JavaScript no DOM:** `addEventListener`, `querySelectorAll`, `dataset` (atributos `data-*`), `classList.toggle` e `appendChild` para reordenar elementos
- **`localStorage`** para guardar informação no navegador
- **Expressões regulares** para limpar e formatar o telefone
- **Validação de formulário** com `required`, `checkValidity()` e `reportValidity()`
- **Git em dupla:** trabalhar no mesmo repositório, fazer *merge* e resolver conflitos
- **Caminhos relativos** entre páginas em pastas diferentes (`../../index.html`), o que importa para o site funcionar no GitHub Pages

## 🛠️ Correções feitas nesta versão

| Problema | Correção |
| --- | --- |
| Na página inicial e na Sobre, o Bootstrap era carregado **depois** do CSS do projeto e sobrescrevia o estilo: o botão "Comprar" ficava **invisível** e a fonte Poppins não era aplicada | CSS do projeto carregado depois do Bootstrap em todas as páginas |
| A página inicial carregava o Bootstrap **duas vezes** (5.3.0 e 5.3.3) | Uma única versão (5.3.3) em todo o site |
| O link **"Contato"** do menu da página inicial abria a página **Sobre** | Aponta para `contato.html` |
| O `index.css` tinha restos de um carrossel antigo, incluindo `input[type="radio"] { display: none; }`, que escondia **qualquer** radio button | Código não usado removido |
| O `detalhe.css` repetia e sobrescrevia regras do `global.css` e do Bootstrap (`body`, `.container`, `footer`), deixando o rodapé da página Sobre diferente das outras | Regras duplicadas removidas |
| O banner promocional era cortado no carrossel (o título "ECOBAG" sumia) | Banner exibido inteiro e clicável |
| Fotos dos produtos com alturas diferentes desalinhavam os cards | Mesma altura com `object-fit: cover` |
| Filtros e ordenação da página de Produtos não funcionavam | Implementados em JavaScript |
| A máscara de telefone formatava fixo errado: `(11) 40028-922` | Agora `(11) 4002-8922` para fixo e `(11) 99999-9999` para celular |
| O carrinho mostrava sempre "3" | Contador real, salvo no navegador |
| Links do rodapé, breadcrumb e botões levavam para `#` | Apontam para as páginas certas |
| Letra russa "и" no texto do contato e "Perfecta" na página de produtos | Corrigidos para "e" e "Perfeita" |
| Título da aba "Document" e `lang="en"` na página inicial | Título "EcoBags - Início" e `lang="pt-BR"` |
| Imagem promocional de **2,9 MB** | Convertida para JPG (≈250 KB) |
| Textos "Lorem ipsum" nos produtos | Descrições reais |

## ▶️ Como abrir

Abra o `index.html` no navegador (ou use a extensão *Live Server* do VS Code). É preciso estar conectado à internet para carregar o Bootstrap, o Font Awesome e as fontes.
