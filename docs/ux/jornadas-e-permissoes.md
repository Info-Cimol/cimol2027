# Jornadas, permissões e mapa do site

Entrega da issue [UX-01](https://github.com/Info-Cimol/cimol2027/issues/5). Parte da página Início que está na branch [`feature/pagina-inicio`](https://github.com/Info-Cimol/cimol2027/tree/feature/pagina-inicio/prototipos/site-novo), em `prototipos/site-novo/index.html`.

| Arquivo | O que é |
| :--- | :--- |
| [sitemap.drawio](sitemap.drawio) | Original editável, com duas páginas: mapa e jornadas. Abre no [draw.io](https://app.diagrams.net) |
| [sitemap.png](sitemap.png) e [jornadas.png](jornadas.png) | As duas páginas em imagem |
| [sitemap.pdf](sitemap.pdf) | As duas páginas em PDF |

Ao mudar o `.drawio`, exporte de novo o PNG e o PDF.

![Mapa do site: área pública, acesso, áreas do estudante e do servidor e painel administrativo](sitemap.png)

![Jornadas de cada perfil, clique a clique](jornadas.png)

## Permissões por perfil

| Área | Rotas | Visitante | Estudante | Servidor | Administrador |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Pública | `/`, `/cursos`, `/a-escola`, `/noticias`, `/calendario`, `/contato` | Sim | Sim | Sim | Sim |
| Acesso | `/login`, `/recuperar-senha`, `/redefinir-senha/{token}` | Sim | Sim | Sim | Sim |
| Conta | `/conta/senha`, `/sair` | Login | Sim | Sim | Sim |
| Estudante | `/estudante/*` | Login | Sim | 403 | 403 |
| Servidor | `/servidor/*` | Login | 403 | Sim | Sim |
| Painel | `/admin/*` | Login | 403 | 403 | Sim |
| Eventos privados | `/servidor/calendario`, `/admin/calendario` | Não | Não | Ver | Ver e editar |

- **Login:** a pessoa vai para `/login` e, depois de entrar, volta para o endereço que tentou abrir (RN-RBAC-01).
- **403:** acesso negado, com página de erro própria (RN-RBAC-02).
- **Servidor** é o perfil de docentes e funcionários, com o nome usado no banco.

## Jornadas

O clique em "Entrar" no formulário de login conta. Digitar, preencher e salvar na tela final não contam.

| Perfil | Objetivo | Caminho | Cliques |
| :--- | :--- | :--- | :---: |
| Visitante | Conhecer um curso e a grade curricular | Início, Cursos, modalidade, página do curso | 3 |
| Visitante | Ler notícias de uma categoria | Início, Notícias, categoria, notícia | 3 |
| Visitante | Consultar o calendário público | Início, Calendário | 1 |
| Visitante | Enviar uma mensagem | Início, Contato | 1 |
| Visitante | Se inscrever na escola | Início, Como entrar, Portal de Matrículas | 2 |
| Estudante | Ver os horários da turma | Início, Entrar, Meus horários | 2 |
| Servidor | Ver o calendário com eventos internos | Início, Entrar, Painel, Calendário completo | 3 |
| Servidor | Ler um comunicado interno | Início, Entrar, Painel, comunicado | 3 |
| Administrador | Montar a grade de um curso | Dashboard, Cursos, Grade | 2 |
| Administrador | Montar os horários de uma turma | Dashboard, Turmas, Horários | 2 |
| Administrador | Publicar uma notícia com fotos | Dashboard, Notícias, Nova notícia | 2 |
| Administrador | Cadastrar um evento | Dashboard, Calendário, Novo evento | 2 |
| Administrador | Cadastrar um usuário e ligar à turma | Dashboard, Usuários, Novo usuário | 2 |
| Administrador | Avisar os servidores | Dashboard, Comunicados, Novo comunicado | 2 |
| Administrador | Atualizar um texto da escola | Dashboard, Páginas, Editar | 2 |
| Administrador | Responder uma mensagem de contato | Dashboard, Contatos, mensagem | 2 |

Para o limite de 3 cliques valer, os wireframes (issue 6) precisam seguir três regras:

1. A grade curricular já aparece aberta na página do curso, sem aba nem botão.
2. O painel do servidor mostra os últimos comunicados, com link direto para cada um.
3. "Grade" e "Horários" são botões na própria lista de cursos e de turmas.

## Regras dos endereços

- Minúsculas, sem acento, com hífen. O curso leva a modalidade no fim: `/cursos/tecnico-em-informatica-integrado` (RN-CUR-02).
- A busca fica na lista de notícias: `/noticias?busca=feintec`.
- `/estudante` e `/servidor` redirecionam para `/estudante/horarios` e `/servidor/painel`; `/admin`, para `/admin/dashboard`.
- `/sair` só aceita POST, com CSRF.
- Em `Routes.php`, os endereços fixos (`/cursos/integrado`, `/admin/noticias/categorias`) vêm antes dos que têm `{slug}` ou `{id}`.

## Categorias de notícias

| Categoria | Slug | Exemplo |
| :--- | :--- | :--- |
| Feiras | `feiras` | Feintec, Mostratec, mostra da Faccat |
| Visitas Técnicas | `visitas-tecnicas` | Visita a empresa ou laboratório |
| Palestras | `palestras` | Convidado fala a uma turma |
| Hackathons | `hackathons` | Hackatime Taquara |
| Eventos Institucionais | `eventos-institucionais` | Aniversário da escola, formatura |
| Editais e Avisos | `editais-e-avisos` | Matrícula, rematrícula, vagas |

São as seis do seeder da issue 11; "Institucional", da issue 5, virou "Eventos Institucionais". Das 23 notícias do site antigo, 21 seriam "Editais e Avisos" e 2 seriam "Feiras".

## Tipos de evento

A visibilidade é escolhida em cada evento. A coluna "Sugestão" é só o valor que o formulário já traz marcado.

| Tipo | Valor no banco | Sugestão | Situação |
| :--- | :--- | :--- | :--- |
| Conselho de Classe | `conselho_classe` | Privado | Na issue 10 |
| Interséries | `interseries` | Público | Na issue 10 |
| Entrega de Notas | `entrega_notas` | Privado | Na issue 10 |
| Início das Aulas | `inicio_aulas` | Público | Na issue 10 |
| Entrega de Boletins | `entrega_boletins` | Público | Na issue 10 |
| Outro | `outro` | Privado | Na issue 10 |
| Inscrições e Matrícula | `matricula` | Público | **Proposta** |
| Feriados e Recessos | `feriado` | Público | **Proposta** |

Sem os dois tipos propostos, 5 dos 6 itens da agenda da Início cairiam em "Outro". A sinaleira também precisa reconhecer as datas de matrícula para contar os dias a partir do calendário.

## O que muda na Início

- [ ] Pôr "Entrar" na barra do topo e no menu do celular. Hoje não há caminho para o login.
- [ ] Transformar os cartões dos cursos em links. Curso com duas modalidades mostra um link para cada.
- [ ] Trocar as âncoras do menu pelas páginas, quando elas existirem. "Como entrar" continua como seção: `/#como-entrar`.
- [ ] Usar um nome só para a mesma coisa: o menu diz "Agenda" e as issues dizem "Calendário". O mapa usa "Calendário".

## Comunicados e documentos internos

O administrador publica em `/admin/comunicados`, e os servidores leem e baixam em `/servidor/comunicados`. Estudantes e visitantes não têm acesso. As regras, as tabelas e as telas estão na issue [ADM-08](https://github.com/Info-Cimol/cimol2027/issues/21).

## A decidir com a equipe

1. **`/restrito`:** as issues 2 e 3 usam esse prefixo. O mapa segue `/estudante` e `/servidor`, como nas issues 5, 12 e 13. Falta corrigir as issues 2 e 3.
2. **Páginas da escola:** o seeder da issue 11 cria sobre, história e infraestrutura. O RF02 também pede equipe diretiva e documentos.
3. **Importar alunos por CSV:** o RF21 cita, mas a issue 15 não. O mapa reserva `/admin/usuarios/importar`.
4. **Modalidade dos 8 cursos:** a escola precisa dizer quais são integrados e quais são concomitantes.

## Critérios de aceite

- [x] Os 22 requisitos funcionais (RF01 a RF22) aparecem no mapa.
- [x] Área pública, estudante, servidor e painel têm rotas e blocos separados.
- [x] Nenhuma jornada principal passa de 3 cliques.
