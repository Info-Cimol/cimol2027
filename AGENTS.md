# Regras para agentes de IA

Leia também o [CONTEXTO.md](CONTEXTO.md), que explica o projeto, o estado atual e as decisões já tomadas.

## Commits e branches

- **Nunca colocar coautoria de IA.** Nada de `Co-Authored-By`, "Generated with" ou link de sessão em commit, PR ou comentário. O `.claude/settings.json` já desliga isso no Claude Code.
- Mensagens em português, no padrão `<tipo>(<escopo>): <descrição curta no imperativo>`. Tipos da issue 2: `feat`, `fix`, `docs`, `style`, `refactor`, `db` e `test`.
- Um assunto por commit.
- Branches `feature/{nome}` ou `fix/{nome}`, a partir da `develop`. Enquanto ela não existir no GitHub, a partir da `main`.
- Não fazer push na `main` nem na `develop`: o código chega lá por Pull Request com uma revisão aprovada.
- Commit, push e PR só quando a pessoa pedir.

## Código

- A documentação oficial são as [issues do repositório](https://github.com/Info-Cimol/cimol2027/issues). Ler a issue da tarefa antes de começar.
- HTML semântico, com `alt` descritivo nas imagens.
- CSS próprio em BEM, com as cores e fontes em variáveis no começo do arquivo.
- JavaScript puro, ES6+, com `const` e `let`. Sem jQuery.
- Bootstrap 5.3 e Bootstrap Icons.
- Contraste mínimo WCAG AA: 4,5:1 no texto normal e 3:1 no texto grande.
- Não mudar o visual além do que foi pedido.

## Conteúdo

- O site é público e de uma escola de verdade. Não publicar como fato o que não tem fonte; se algo for de exemplo, marcar no código e avisar.
- Não publicar nomes de candidatos, de suplentes nem dados pessoais de alunos.
- O repositório é público: nunca versionar senhas, chaves ou `.env`.

## Antes de dizer que terminou

Abrir a página e conferir em 1440×900, 1366×657, 1024×768, 820×1180, 390×844, 375×812 e 360×800, além do teclado e do zoom de 200%. Os comandos estão no [CONTEXTO.md](CONTEXTO.md#como-ver-e-testar).
