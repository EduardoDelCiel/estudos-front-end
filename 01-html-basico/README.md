# 01 · HTML Básico (Aula 03)

Primeiros exercícios de HTML da faculdade (FIAP, março de 2025): formulários, imagens, links, `iframe` e HTML semântico.

> Projeto original: [EduardoDelCiel/Aula03](https://github.com/EduardoDelCiel/Aula03)

## 📂 Estrutura

```
01-html-basico/
├── index.html                                 # meu exercício: formulário + imagens
├── meu/
│   └── licao-da-aula.html                     # minha lição feita em aula
├── pages/
│   ├── aula03-ex1-formularios-multimidia.html # exemplo da aula: formulários, imagens, iframe e vídeo
│   ├── aula03-ex2-html-semantico.html         # exemplo da aula: tags semânticas
│   └── pagina-fonte.html                      # página carregada dentro do iframe
└── img/                                       # imagens usadas nas páginas
```

## 🧠 O que aprendi

- **Estrutura de um documento HTML**: `<!DOCTYPE>`, `<html lang>`, `<head>`, `<meta charset>`, `<meta viewport>` e `<title>`.
- **Formulários**: `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<input>` (`text`, `radio`, `checkbox`), `<select>`/`<option>`, `<textarea>` e os três tipos de `<button>` (`submit`, `reset` e `button`).
- O atributo **`name`** agrupa os `radio` (só um pode ser marcado), e o **`value`** é o que vai junto quando o formulário é enviado.
- **`<label for="...">`** precisa apontar para o **`id`** do campo: assim, clicar no texto seleciona o campo.
- **Imagens** com `<img src alt>` e **caminhos relativos** (`img/...` na mesma pasta, `../img/...` uma pasta acima).
- **Links em imagens** (um `<img>` dentro de um `<a>`).
- **`<iframe>`** para mostrar outra página dentro da página, incluindo um vídeo do YouTube.
- **HTML semântico**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<abbr>` e o atributo `lang`.

## 🛠️ Correções feitas nesta versão

| Problema | Correção |
| --- | --- |
| `index.HTML` e `liçao da aula.hTM` tinham extensão em maiúsculas, acento e espaço no nome (o GitHub Pages não abre `index.HTML` como página inicial) | Renomeados para `index.html` e `licao-da-aula.html` |
| As imagens do `index` usavam `../img/...` e não apareciam | Caminho corrigido para `img/...` |
| No exemplo 1 as imagens e o `iframe` apontavam para arquivos que não existiam | Caminhos corrigidos e criada a `pagina-fonte.html` |
| Tag inválida `<legend:>` | Trocada por `<legend>` |
| A opção "Feminino" enviava o valor `Masculino` | Valor corrigido |
| `<label for>` sem `id` correspondente | Adicionados os `id`s e `<label>` envolvendo radios e checkboxes |
| O logo da FIAP levava para um canal da Twitch e tinha `alt="alan"` | Agora leva para o site da FIAP, com `alt` descritivo |
| `width="200px"` (o atributo `width` não aceita unidade) | `width="200"` |
| Erros de digitação ("Escreava", "informaçoes", "Medio"...) | Corrigidos |

**Melhorias:** menu no `index.html` ligando todas as páginas e link "Voltar" em cada exercício.

## ▶️ Como abrir

Abra o arquivo `index.html` no navegador (ou use a extensão *Live Server* do VS Code).
