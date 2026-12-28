# Handoff: do protótipo para o CodeIgniter

Entrega da issue [UI-02](https://github.com/Info-Cimol/cimol2027/issues/8). Para quem vai transformar as telas de [`prototipos/site/`](../../prototipos/site/) em Views.

| Para saber | Veja |
| :--- | :--- |
| Como é cada tela | `prototipos/site/index.html`, botão "Telas do protótipo" |
| Fluxos, estados vazio, erro e sucesso | [wireframes.md](../ux/wireframes.md) |
| Cores, letras, espaços, grade e contraste | [DESIGN_TOKENS.md](DESIGN_TOKENS.md) |
| Peças prontas para copiar | `prototipos/site/design-system.html` |
| Rotas e permissões | [jornadas-e-permissoes.md](../ux/jornadas-e-permissoes.md) |

O caminho do arquivo é a rota: `admin/noticias/novo.html` é `/admin/noticias/novo`. O `index.html` de cada pasta é a lista.

## O que copiar

A pasta `prototipos/site/assets/` inteira vai para `public/assets/`, com os arquivos de licença:

| Pasta | O que tem |
| :--- | :--- |
| `css/` | `base`, `tokens` e `componentes` valem para todas as telas; `publico`, `restrito` e `admin`, para a área de cada um |
| `js/` | `comum` vale para todas as telas; `calendario` e `galeria`, para quem usa a peça; `publico`, `restrito` e `admin`, para a área de cada um |
| `img/` | `marca/`, `escola/` (fotos do CIMOL), `pessoas/` e `noticias/` (quase todas [provisórias](#fotos-provisórias)) e `compartilhar.jpg` |
| `fonts/`, `icones/`, `vendor/` | Letras, ícones e Bootstrap |

O que está fora dela não vai: `prototipo/` (guia de estilo, lista de telas e modo wireframe) e `molduras/` (topo, menu e rodapé soltos, para o guia).

## Layouts

As folhas entram nesta ordem. O Bootstrap vem dentro de `base.css`, em uma camada por baixo das nossas regras.

| Layout | CSS | JavaScript | Telas |
| :--- | :--- | :--- | :--- |
| `layouts/publico.php` | base, tokens, componentes, publico | bootstrap, comum, publico | Área pública. A Início e o Calendário somam `calendario.js`; as notícias e a Infraestrutura, `galeria.js`; a 404, `restrito.css` |
| `layouts/restrito.php` | base, tokens, componentes, restrito | bootstrap, comum, restrito | Login, senha, estudante, servidor e 403. O calendário do servidor soma `calendario.js` |
| `layouts/admin.php` | base, tokens, componentes, restrito, admin | bootstrap, comum, restrito, admin | Painel |

- Os ícones são `<use href="#i-nome">`, e os desenhos ficam em um `<svg>` escondido no começo do `<body>`. No protótipo, cada tela traz só os que usa. No portal, ponha todos em uma view parcial, com `id="i-nome-do-arquivo"`.
- O `<main>` de cada tela vira uma View. Topo, rodapé, menu do painel, recados e janela de excluir viram `partials/`. As três molduras prontas estão em `prototipos/site/molduras/`.

## O que apagar do HTML

| No protótipo | No portal |
| :--- | :--- |
| `prototipo/telas.css` e `prototipo/telas.js` | Apagar as duas linhas do `<head>` |
| Tudo a partir de `<!-- só do protótipo: a lista de telas -->` | Apagar |
| `.so-prototipo` (atalhos de login) e `data-simula` | Apagar |
| `data-exemplo` | Trocar o texto pelo dado do banco e apagar |
| `data-ilustrativa` | Trocar a foto e apagar |
| `data-hoje` | Apagar: o script passa a usar o dia de verdade |
| `<script data-registros>` | Apagar: o Controller preenche o formulário |

## O que passa a ser do servidor

| No protótipo | No portal |
| :--- | :--- |
| Busca, filtro e páginas feitos no navegador (`data-lista`) | Consulta e `pager` do CodeIgniter, com os filtros no endereço (`?busca=`, `?pagina=`) |
| `<script data-eventos>` com `{ tipos, eventos }` | O mesmo formato, vindo do `CalendarioService`. **Evento privado nunca vai para a página pública**, nem escondido |
| Datas da sinaleira na lista `FASES` de `publico.js` | Eventos de matrícula e de início das aulas |
| Recado depois de salvar (`data-recado`) | `setFlashdata()`, no mesmo lugar (`data-flash`) |
| Erro de campo (`data-valida`) | A conferência no navegador continua. O erro do servidor usa a mesma marcação: `.campo--erro` na caixa, `aria-invalid="true"` no campo e `old()` no valor |
| Login pelo e-mail digitado | `AuthService` e limite de tentativas (issue 12). A mensagem de erro não diz se o e-mail existe |
| `sair.html` | `/sair` por POST, com CSRF |
| Mensagem lida, guardada em `localStorage` | `contatos_mensagens.lida` |
| Planilha lida no navegador | `ImportacaoUsuarioService`, que confere tudo de novo |
| Editor com `contenteditable` | Quill ou Summernote (issue 3), e o HTML limpo antes de salvar |
| Arquivos escolhidos, que não saem da tela | Upload com tipo real conferido e nome sorteado (issue 2) |

Todo formulário precisa de `csrf_field()`, e toda saída, de `esc()`.

## Campos e colunas

O `name` dos campos é o da coluna da issue 10. As exceções:

| Campo | Coluna |
| :--- | :--- |
| `endereco` | `slug` |
| `categoria`, `curso` | `categoria_id`, `curso_id` |
| `perfil`, `turma` (usuário) | `users.role`, `estudante_turmas.turma_id` |
| `setor` (contato) | `contatos_mensagens.assunto` |
| `cor` (categoria) | `noticia_categorias.cor_badge` |
| `hora_inicio`, `hora_fim` (evento) | Entram no `DATETIME` de `data_inicio` e `data_fim` |
| `etapa`, `letra` (turma) | Só montam `turmas.codigo` |
| `ch` (disciplina) | `curso_disciplinas.carga_horaria` |
| `dia`, `de`, `ate`, `nome`, `prof` (aula) | `dia_semana`, `hora_inicio`, `hora_fim`, `disciplina_id`, `docente_nome` |

Os tipos de evento têm nome curto no JavaScript:

| No protótipo | `eventos_calendario.tipo` |
| :--- | :--- |
| `inscricoes`, `feriados` | `matricula`, `feriado` (propostos, ainda fora da issue 10) |
| `aulas`, `boletins`, `notas`, `conselho` | `inicio_aulas`, `entrega_boletins`, `entrega_notas`, `conselho_classe` |
| `interseries`, `outro` | Iguais |

### O que falta no banco

As telas mostram estas informações, e a issue 10 não tem onde guardar:

1. `curso_disciplinas`: se a disciplina é do curso técnico ou do Ensino Médio.
2. `cursos`: a foto do curso.
3. `turmas`: o ano ou semestre da turma.
4. `eventos_calendario.tipo`: os valores `matricula` e `feriado`.
5. Os arquivos da página pública de documentos.
6. `comunicados` e `comunicado_anexos`: estão na issue 21.

## Computador, tablet e celular

As quebras são as do Bootstrap: 576, 768, 992, 1200 e 1400 px. Os wireframes mostram 1440 e 375 px. Entre uma e outra:

| Parte | Celular | Muda em | Computador |
| :--- | :--- | :--- | :--- |
| Menu do site | Painel que abre da direita | 1200 px | Barra com submenus |
| Topo dos portais | Links em uma segunda linha, sem o nome da escola | 768 px | Uma linha só |
| Capas com pessoa | Texto e, embaixo, a pessoa | 992 px | Lado a lado |
| Quadros dos cursos | 2 por linha | 768 px | 4 por linha |
| Integrado e concomitante | Um embaixo do outro | 768 px | Lado a lado |
| Lista de cursos | 1 por linha | 576 e 1200 px | 2 e depois 4 por linha |
| Notícias | 1 por linha | 576 e 992 px | 2 e depois 3 por linha |
| Calendário do mês | Dias marcados e lista embaixo | 992 px | Eventos dentro do dia |
| Horários do estudante | Um dia por vez, em abas | 992 px | Semana inteira |
| Menu do painel | Abre por cima da tela | 992 px | Fixo, e recolhe para 76 px |
| Tabelas do painel | Cada linha vira um bloco | 760 px de espaço | Tabela |
| Formulários do painel | Publicação embaixo do texto | 1200 px | Coluna de 340 px à direita |
| Montagem dos horários | Um dia por vez, em abas | 1200 px | Seis colunas |

- **Tabela que vira bloco:** a classe é `tabela--blocos`, e cada `<td>` precisa de `data-rotulo` com o nome da coluna. Ela olha o espaço que tem, não a tela.
- **Tela baixa:** no login, o lema some quando a altura é de até 760 px, para o formulário caber sem rolar.
- **Toque:** botões, campos, abas e itens de menu têm pelo menos 44 px de altura no celular. Links da faixa do topo, da trilha de navegação, das tabelas e do rodapé têm de 32 a 40 px. Nada fica abaixo de 24 px, o mínimo da WCAG 2.2 AA.
- **Movimento:** as animações só existem para quem não pediu menos movimento no sistema.

## Integrado, concomitante, público e privado

A cor nunca vai sozinha: o selo sempre tem o nome e um ícone. No calendário, o evento privado também tem a trama listrada.

| | Selo | Aparência |
| :--- | :--- | :--- |
| Integrado | `selo--integrado` | Azul com letra branca |
| Concomitante | `selo--concomitante` | Dourado com letra azul-noite |
| Público | `selo--publico` | Branco com contorno azul, globo e "Público" |
| Privado | `selo--privado` | Azul-noite com trama, cadeado e "Só para a equipe" |

## Imagens que a escola vai enviar

| Uso | Tamanho mínimo | Arquivo | Versões para gerar |
| :--- | :--- | :--- | :--- |
| Foto de notícia | 1600 × 1067, deitada | JPG ou WebP, até 5 MB | 400, 700 e 1400 px de largura |
| Pessoa do curso | 900 × 1400, em pé, sem fundo | PNG ou WebP, até 5 MB | 760 e 1400 px de altura |
| Foto da escola | 1600 × 1067, deitada | JPG ou WebP, até 5 MB | 640 e 1200 px de largura |
| Foto de lado a lado | 2400 × 1500, deitada | JPG ou WebP, até 5 MB | 750, 1000, 1600 e 2400 px de largura |
| Imagem de compartilhar | 1200 × 630 | JPG | Uma só |

- As versões entram no `srcset`. O serviço de imagem do CodeIgniter (`\Config\Services::image()`) gera em WebP.
- `compartilhar.jpg` é a capa da Início fotografada: `node prototipos/ferramentas/compartilhar.mjs` refaz.
- Quem aparece nas fotos precisa de autorização de imagem. Menor de idade, dos responsáveis.

## Marca, favicon, ícones e letras

| Arquivo | Uso |
| :--- | :--- |
| `marca/marca.svg` e `marca-branca.svg` | Brasão com o nome, em fundo claro e em fundo azul |
| `marca/brasao.svg` | Brasão colorido |
| `marca/brasao-branco.svg` e `brasao-azul-noite.svg` | Uma cor só: marca-d'água e impressão |
| `marca/marca-400.png`, `marca-branca-400.png`, `brasao-512.png`, `brasao-branco-512.png` | Onde não dá para usar SVG, como e-mail e documento |
| `marca/favicon.svg` e `favicon.ico` | Aba do navegador |
| `marca/favicon-180.png` | Atalho no iPhone |
| `marca/favicon-192.png` e `favicon-512.png` | Atalho no Android, quando houver manifesto |
| `icones/*.svg` | Os 94 ícones usados, com o nome do Bootstrap Icons |

Nomes de arquivo: minúsculas, sem acento, com hífen e o tamanho no fim, como `fachada-760.webp`.

| Parte | Licença | Arquivo |
| :--- | :--- | :--- |
| Palanquin e Barlow Condensed | SIL Open Font License 1.1 | `fonts/OFL.txt` |
| Bootstrap Icons | MIT | `icones/LICENSE` |
| Bootstrap 5.3 | MIT | `vendor/bootstrap/LICENSE` |
| Mapas da página de contato | OpenStreetMap, ODbL | Crédito já escrito embaixo do mapa |
| Fotos de `pessoas/` e `noticias/` | Unsplash License | Provisórias: veja a [lista](#fotos-provisórias) |

## Fotos provisórias

São do Unsplash e servem só para mostrar o desenho. Para trocar, salve a foto nova com o mesmo nome e tamanho, mude o `alt` e apague o `data-ilustrativa`. No botão "Telas do protótipo", a chave "Contornar o que é de exemplo" põe um contorno verde em todas.

| Arquivo em `img/` | Onde aparece | Foto original | Marca à vista |
| :--- | :--- | :--- | :--- |
| `pessoas/abertura` | Capa da Início e `compartilhar.jpg` | [Fotografía Editorial](https://unsplash.com/photos/alk8VxQSmJs) | Estampa da camiseta |
| `pessoas/como-entrar` | Início, "Como entrar" | [Ivan Kazlouskij](https://unsplash.com/photos/rTTYQeEQFC8) |  |
| `pessoas/contato` | Contato | [Oluwaseyi Akinlolu](https://unsplash.com/photos/dPQBwZ6d-NU) |  |
| `pessoas/equipe` | A escola e Equipe | [SoyBreno](https://unsplash.com/photos/vIE7XtQ_5ek) |  |
| `pessoas/integrado` | Cursos integrados | [Anna Oliinyk](https://unsplash.com/photos/1TSNBEzGIEQ) |  |
| `pessoas/concomitante` | Cursos concomitantes | [Micheal Ogungbe](https://unsplash.com/photos/pBR_6uEh6F0) |  |
| `pessoas/design-de-moveis` | Início e Cursos | [Look Studio](https://unsplash.com/photos/UCBr29iulL4) |  |
| `pessoas/eletronica` | Início e Cursos | [TStudio_lv](https://unsplash.com/photos/m5NW-L-0YC8) | Casaco |
| `pessoas/eletrotecnica` | Início e Cursos | [Muhammad Faiz Zulkeflee](https://unsplash.com/photos/8RWdrxNOlv8) | Jaqueta e livro |
| `pessoas/informatica` | Início e Cursos | [Sincerely Media](https://unsplash.com/photos/4oHPPHgRow4) | Notebook |
| `pessoas/mecanica` | Início e Cursos | [Kevin Sicher](https://unsplash.com/photos/ed2WMDki6cM) |  |
| `pessoas/meio-ambiente` | Início e Cursos | [Rizky Sabriansyah](https://unsplash.com/photos/gCHnyaJdgPk) |  |
| `pessoas/moveis` | Início e Cursos | [Max Harlynking](https://unsplash.com/photos/zaItO-b0afs) | Boné |
| `pessoas/quimica` | Início e Cursos | [Chidera Faustina Okeke](https://unsplash.com/photos/PMdhuf3r8Sg) |  |
| `noticias/hackathon` | Notícia do Hackatime | [Nik](https://unsplash.com/photos/73_kRzs9sqo) | Notebook |
| `noticias/laboratorio-de-quimica` | Notícia da visita de Química | [@thefourthwxll](https://unsplash.com/@thefourthwxll) | Cinto |
| `noticias/oficina-de-moveis` | Notícia dos bancos | [@baileyal3xander](https://unsplash.com/@baileyal3xander) |  |
| `noticias/placa-eletronica` | Notícia do robô | [@meanduck](https://unsplash.com/@meanduck) |  |
| `noticias/programacao` | Notícia da maratona | [@arifriyanto](https://unsplash.com/@arifriyanto) |  |
| `noticias/estudo-na-mata` | Notícia do estudo de campo | [@dropfastcollective](https://unsplash.com/@dropfastcollective) |  |
| `noticias/feira-de-projetos` | Notícia da Feintec 2027 | [@ziontech](https://unsplash.com/@ziontech) |  |
| `noticias/design-de-moveis` | Galeria da notícia dos bancos | [@craftkitties](https://unsplash.com/@craftkitties) |  |

## A decidir com a equipe

1. **Bibliotecas da issue 3:** ela cita FullCalendar e GLightbox. O protótipo já faz o calendário e a galeria com JavaScript próprio, em `calendario.js` e `galeria.js`. Usar o que está pronto economiza duas dependências.
2. **Colunas que faltam:** a lista acima precisa entrar na issue 10 antes das migrations.
3. **Endereços:** as dúvidas sobre `/restrito`, páginas da escola e importação estão em [jornadas-e-permissoes.md](../ux/jornadas-e-permissoes.md#a-decidir-com-a-equipe).
