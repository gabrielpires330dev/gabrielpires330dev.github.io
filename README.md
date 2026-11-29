# gabrielpires330dev.github.io

Portfólio pessoal de Gabriel Pires — site estático (HTML, CSS e JS puro) publicado no GitHub Pages:
https://gabrielpires330dev.github.io

## Arquivos
- `index.html` — estrutura e textos (Sobre, Contato, meta tags)
- `style.css` — visual; a cor de destaque fica em `--accent` no topo
- `script.js` — lista de projetos e animações
- `favicon.svg` — ícone da aba

## Como editar os projetos
Abra `script.js` e edite o array `projetos` no topo. Cada projeto é um objeto:

```js
{
  nome: "Meu Projeto",
  descricao: "Descrição curta.",
  imagem: "img/print.png",         // "" usa o placeholder com gradiente
  cores: ["#7c5cff", "#22d3ee"],   // cores do placeholder
  tags: ["HTML", "CSS"],
  repositorio: "https://github.com/gabrielpires330dev/meu-projeto",
  demo: "https://..."              // "" esconde o botão "Ver demo"
}
```

Para adicionar um projeto, copie um objeto, cole no fim do array e edite. Para usar um print, crie a pasta `img/`, coloque a imagem lá e preencha `imagem`.

## Testar localmente
Basta abrir `index.html` no navegador.
