# Contexto do projeto

Portal novo da Escola Técnica Estadual Monteiro Lobato (CIMOL), de Taquara, RS. É um trabalho da própria escola, pedido pela coordenação do curso de Informática. A versão final será em PHP com CodeIgniter 4 e MySQL, conforme as [issues](https://github.com/Info-Cimol/cimol2027/issues).

Atualizado em 25/12/2026.

## Estado atual

Ainda não há CodeIgniter no repositório. A etapa de design está pronta e dividida em um Pull Request por issue, para juntar nesta ordem:

| Issue | Branch | O que traz |
| :--- | :--- | :--- |
| [UX-01](https://github.com/Info-Cimol/cimol2027/issues/5) | `feature/ux-01-sitemap` | Mapa do site, jornadas e permissões |
| [UX-02](https://github.com/Info-Cimol/cimol2027/issues/6) | `feature/ux-02-wireframes` | [wireframes.md](docs/ux/wireframes.md): as telas de cada fluxo e os estados vazio, erro e sucesso |
| [UI-01](https://github.com/Info-Cimol/cimol2027/issues/7) | `feature/ui-01-design-system` | Guia de estilo, `assets/` e [DESIGN_TOKENS.md](docs/design/DESIGN_TOKENS.md) |
| [UI-02](https://github.com/Info-Cimol/cimol2027/issues/8) | `feature/ui-02-alta-fidelidade`, que sai da anterior | As 92 telas, o plugin do Figma e o [HANDOFF.md](docs/design/HANDOFF.md) |

## Pastas

| Pasta | O que é |
| :--- | :--- |
| `docs/ux/`, `docs/design/` | Os documentos de cada entrega |
| `prototipos/site/` | **O protótipo de alta fidelidade.** O caminho do arquivo é a rota do portal. O HTML é gerado: não editar à mão |
| `prototipos/site/assets/` | CSS, JavaScript, imagens, letras e ícones: é o que vai para `public/assets/` |
| `prototipos/site/prototipo/`, `molduras/` | Só do protótipo: guia de estilo, lista de telas, modo wireframe, e o topo, o menu e o rodapé soltos |
| `prototipos/fonte/` | O gerador, sem dependências. Textos e dados em `dados.mjs`, topo, menu e rodapé em `molduras.mjs`, peças em `pecas.mjs` e as telas em `telas/` |
| `prototipos/figma/` | Plugin local que monta as telas no Figma: `roteiro.mjs` diz quais e em que ordem, `extrair.mjs` lê cada tela no Chrome e `code.js` desenha |
| `prototipos/ferramentas/` | `conferir.mjs` confere as telas e os cliques, e `compartilhar.mjs` refaz a imagem de compartilhar |

A branch `feature/pagina-inicio` guarda o começo do trabalho: a réplica do site antigo (`prototipos/site-estatico/`), os arquivos recuperados do Web Archive (`prototipos/arquivos-originais/`) e a segunda versão da Início (`index-v2.html`), que foi recusada. Não apagar essa branch, e não levar essas pastas para a `main`: a licença das imagens de banco era da agência, e os arquivos da segunda versão não têm licença.

## Decisões já tomadas

- **Visual próprio, com a energia do site antigo:** pessoas grandes na tela, blocos fortes de azul e dourado, cara de escola. O site antigo foi feito pela agência Aclive Propaganda, e a ideia é não depender do crédito dela. Por isso a réplica serve só de referência.
- **Lema oficial:** "Tecnicamente, sua melhor opção." É o título principal da Início.
- **Letras:** o lema e o "CIMOL" da barra usam Palanquin Bold, a mesma do site antigo. Os outros títulos usam Barlow Condensed, e o texto, Palanquin.
- **Cores:** azul `#1e4fa8`, azul-noite `#0e1b33` e dourado `#f5b82e`.
- **Sinaleira com contador:** lembra a primeira sinaleira com contador digital do Brasil, montada no CIMOL. No topo, conta os dias até a próxima data de matrícula.
- **Só informação com fonte:** prêmios, cursos e história vêm do site antigo, e as datas vêm da Seduc.

## O que a próxima pessoa precisa saber

- **Datas da sinaleira:** ficam na lista `FASES`, em `prototipos/site/assets/js/publico.js`. As da agenda e do calendário ficam em `EVENTOS`, em `prototipos/fonte/dados.mjs`. As duas precisam ser atualizadas todo ano, até virem do calendário do `/admin`.
- **Conteúdo de exemplo:** nenhuma fonte diz a modalidade, o turno, a duração e a grade de cada curso. No protótipo isso é exemplo, marcado com `data-exemplo`, e precisa ser confirmado antes de publicar. As fotos do Unsplash têm `data-ilustrativa`. No botão "Telas do protótipo" há uma chave que contorna os dois.
- **Wireframes:** são um modo do próprio protótipo. Abra qualquer tela com `?wireframe` no fim do endereço, ou use o botão "Ver como wireframe". O visual está em `prototipos/site/prototipo/telas.css`.
- **Design tokens:** ficam em `prototipos/site/assets/css/tokens.css`. O `montar.mjs` escreve o `DESIGN_TOKENS.md` a partir deles: não editar o documento à mão.

## Pendências

- [ ] Trocar as fotos do Unsplash (`data-ilustrativa`) por fotos de alunos do CIMOL, com autorização de imagem. A lista está no [handoff](docs/design/HANDOFF.md#fotos-provisórias).
- [ ] Confirmar a autorização de imagem dos alunos nas fotos da Feintec e da mostra da Faccat.
- [ ] Confirmar com a escola as modalidades, os turnos, as grades e os nomes da direção.
- [ ] Issues 6, 7 e 8: as telas já estão montadas no Figma. Falta dar nome ao arquivo, compartilhar e pôr o link em cada issue.
- [ ] Acertar na issue 10 as colunas que faltam. A lista está no [handoff](docs/design/HANDOFF.md#o-que-falta-no-banco).
- [ ] Levar as telas para o CodeIgniter, como explica o [handoff](docs/design/HANDOFF.md).
- [ ] Quando o site for para o ar, pôr o endereço completo no `og:image` e ligar o `canonical`.

## Como ver e testar

Para ver, abra `prototipos/site/index.html` com dois cliques.

Para mudar uma tela, edite a pasta `prototipos/fonte/` e monte de novo. O comando também confere os links:

```powershell
node prototipos/fonte/montar.mjs
```

Para conferir todas as telas em 8 tamanhos (rolagem lateral, texto cortado, contraste, títulos e erros de JavaScript) e os 25 fluxos de clique:

```powershell
node prototipos/ferramentas/conferir.mjs
```

É preciso ter o Node 22 ou mais novo e o Google Chrome. Se o Chrome estiver em outro lugar, aponte com a variável de ambiente `CHROME`.

## Como levar para o Figma

O plano gratuito basta. É preciso o Figma instalado no computador, porque plugin local não abre no navegador.

1. Gere o arquivo das telas. Leva uns 3 minutos e cria o `prototipos/figma/telas.cimol`, que não vai para o Git:

   ```powershell
   node prototipos/figma/extrair.mjs
   ```

2. No Figma, crie um arquivo vazio. No menu, em Plugins, Development, Import plugin from manifest, escolha `prototipos/figma/manifest.json`. Só na primeira vez.
3. Em Plugins, Development, abra "CIMOL: montar as telas", escolha o `telas.cimol` e clique em "Montar". Leva uns 9 minutos. Deixe a janela do plugin aberta até aparecer "Pronto" e fique na aba Design: com a Prototype aberta, o Figma redesenha as ligações o tempo todo e demora mais.

O plugin cria três páginas: wireframes, guia de estilo e alta fidelidade. Se rodar de novo, ele troca só os quadros que criou. Por isso, não edite esses quadros: mude o protótipo e monte outra vez.

## Fontes dos dados

- [Inscrições da rede estadual para 2027](https://estado.rs.gov.br/inscricoes-na-rede-estadual-de-ensino-para-o-ano-letivo-de-2027-encerram-se-na-sexta-6)
- [Prazo das matrículas presenciais](https://estado.rs.gov.br/prazo-para-efetivar-as-matriculas-presenciais-na-rede-estadual-de-ensino-comeca-nesta-quarta-feira-9)
- [Modalidades e ano letivo](https://www.estado.rs.gov.br/aberto-periodo-de-inscricoes-para-ingresso-na-rede-estadual-de-educacao)
- [Hackatime Taquara 2025](https://www.sicredi.com.br/coop/caminhodasaguasrs/noticias/inovacao/hackatime-taquara-2025-reune-jovens-estudantes-para-encontrar-solucoes-inovadoras/)
- [Prótese para animais, Faccat](https://www2.faccat.br/portal/sites/default/files/PR%C3%93TESES%20PARA%20ANIMAIS%20IMPRESSAS%20EM%203D.pdf)
- [Site antigo no Web Archive](http://web.archive.org/web/20260215141042/https://www.cimol.g12.br/)

## Skills usadas no Claude Code

As telas foram feitas com o plugin `frontend-design`. Ele fica instalado em cada computador, não no repositório.
