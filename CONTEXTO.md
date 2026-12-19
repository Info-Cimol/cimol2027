# Contexto do projeto

Portal novo da Escola Técnica Estadual Monteiro Lobato (CIMOL), de Taquara, RS. É um trabalho da própria escola, pedido pela coordenação do curso de Informática. A versão final será em PHP com CodeIgniter 4 e MySQL, conforme as [issues](https://github.com/Info-Cimol/cimol2027/issues).

Atualizado em 19/12/2026.

## Estado atual

Ainda não há CodeIgniter no repositório. O que existe são protótipos em HTML, na pasta `prototipos/`:

| Pasta | O que é |
| :--- | :--- |
| `site-novo/` | **A página Início nova.** `index.html` é a v3, a versão atual |
| `site-novo/index-v2.html` | Versão anterior, recusada por ficar sem graça. Só para comparação |
| `site-estatico/` | Réplica das seis páginas do site antigo, usada como referência |
| `arquivos-originais/` | Imagens, fontes e CSS do site antigo, recuperados do Web Archive |
| `ferramentas/` | Scripts de conferência |

O histórico desta etapa está em [docs/feature-pagina-inicio.md](docs/feature-pagina-inicio.md).

## Decisões já tomadas

- **Visual próprio, com a energia do site antigo:** pessoas grandes na tela, blocos fortes de azul e dourado, cara de escola. O site antigo foi feito pela agência Aclive Propaganda, e a ideia é não depender do crédito dela. Por isso a réplica serve só de referência.
- **Lema oficial:** "Tecnicamente, sua melhor opção." É o título principal da Início.
- **Letras:** o lema e o "CIMOL" da barra usam Palanquin Bold, a mesma do site antigo. Os outros títulos usam Barlow Condensed, e o texto, Palanquin.
- **Cores:** azul `#1e4fa8`, azul-noite `#0e1b33` e dourado `#f5b82e`.
- **Sinaleira com contador:** lembra a primeira sinaleira com contador digital do Brasil, montada no CIMOL. No topo, conta os dias até a próxima data de matrícula.
- **Só informação com fonte:** prêmios, cursos e história vêm do site antigo, e as datas vêm da Seduc.

## O que a próxima pessoa precisa saber

- **Datas da sinaleira:** ficam na lista `FASES`, em `prototipos/site-novo/assets/js/publico.js`. As da agenda ficam no HTML. As duas precisam ser atualizadas todo ano, até virem do calendário do `/admin`.
- **Arquivos só da v2:** `system.css`, `system.js`, `ui/`, `motion/`, `layout/` e `moments/`, em `prototipos/site-novo/assets/`, vêm de uma skill sem arquivo de licença. A v3 não usa nenhum deles.
- **Modalidades:** nenhuma fonte diz qual curso é integrado e qual é concomitante, então a página não afirma isso.

## Pendências

- [ ] Trocar as 11 fotos ilustrativas do Unsplash por fotos de alunos do CIMOL, com autorização de imagem. A lista está em [PLANO-REDESIGN.md](prototipos/site-novo/PLANO-REDESIGN.md).
- [ ] Confirmar a autorização de imagem dos alunos nas fotos da Feintec e da mostra da Faccat.
- [ ] Antes de ir para a `develop`, decidir se saem do repositório a v2 com os arquivos sem licença e os modelos de banco de imagens em `arquivos-originais/images` (`estudante*.png`, `55879.png` e `OBC8JS0.png`), cuja licença era da agência.
- [ ] Criar as páginas que faltam: cursos, notícias, calendário, contato e login. Hoje o menu leva a seções da própria Início.
- [ ] Levar a Início para o CodeIgniter: `assets/` vai para `public/assets/`; cabeçalho e rodapé viram `app/Views/layouts/publico.php`; o `<main>` vira uma view em `app/Views/publico/`.
- [ ] Quando o site for para o ar, pôr o endereço completo no `og:image` e ligar o `canonical`.

## Como ver e testar

Para ver, abra `prototipos/site-novo/index.html` com dois cliques.

Para conferir, é preciso ter Node 22 ou mais novo e o Google Chrome. Rode de dentro de `prototipos/`, trocando o endereço pelo caminho no seu computador:

```powershell
node ferramentas/medir.mjs "file:///C:/caminho/cimol2027/prototipos/site-novo/index.html" 1366x657 ferramentas/sobreposicao.js
```

```powershell
node ferramentas/medir.mjs "file:///C:/caminho/cimol2027/prototipos/site-novo/index.html" 1440x900 ferramentas/contraste.js
```

- `sobreposicao.js` aponta seção que invade a próxima e rolagem lateral. A sinaleira sobre a foto do topo aparece em "choca" e é proposital.
- `contraste.js` lista em "ruins" os textos abaixo do mínimo da WCAG AA.
- `janela.mjs` tira capturas depois de cliques e teclas de verdade.
- Se o Chrome estiver em outro lugar, aponte com a variável de ambiente `CHROME`.

## Skills usadas no Claude Code

A v3 foi feita com o plugin `frontend-design`. A v2 usou as skills `design-taste-frontend` e `web-design-guidelines`. Elas ficam instaladas em cada computador, não no repositório.
