# Dicionário de Dados — CIMOL

Modelo físico da issue DB-01. O diagrama editável está em [`der_cimol.dbml`](der_cimol.dbml) e a imagem exportada em [`der_cimol.png`](der_cimol.png).

## Convenções

- SGBD: MySQL 8+, engine InnoDB.
- Charset: `utf8mb4`.
- Collation: `utf8mb4_unicode_ci`.
- Chaves primárias: `id BIGINT UNSIGNED AUTO_INCREMENT`.
- Tabelas e colunas: `snake_case`, sem acentos, tabelas no plural.
- Timestamps: `created_at`, `updated_at` e `deleted_at` (`DATETIME NULL`).
- Booleanos: `TINYINT(1)` no MySQL, representados como `boolean` no DBML.
- Todas as foreign keys possuem regra explícita de `ON DELETE` e `ON UPDATE` no DER editável.

## Resumo das tabelas

| Tabela | Responsabilidade | Relacionamentos principais |
| --- | --- | --- |
| `users` | Contas de administradores, servidores e estudantes. | Origem de autoria, vínculos de estudantes e auditoria de conteúdo. |
| `cursos` | Cursos técnicos e modalidade ofertada. | Possui disciplinas e turmas. |
| `curso_disciplinas` | Disciplinas e etapas da grade curricular. | Pertence a um curso e é referenciada por horários. |
| `turmas` | Turmas letivas por curso, turno e ano. | Possui estudantes e horários. |
| `estudante_turmas` | Vínculo do estudante com a turma. | Liga `users` e `turmas`. |
| `horarios_aula` | Horário semanal da turma. | Liga turma e disciplina. |
| `noticia_categorias` | Categorias de notícias. | Uma categoria possui várias notícias. |
| `noticias` | Publicações institucionais. | Liga categoria, autor e galeria de imagens. |
| `noticia_imagens` | Imagens e capa de uma notícia. | Cada imagem pertence a uma notícia. |
| `eventos_calendario` | Eventos públicos e privados. | Registra o usuário que criou o evento. |
| `paginas_institucionais` | Conteúdo gerenciável da escola. | Registra o último editor. |
| `contatos_mensagens` | Mensagens recebidas pelo formulário público. | Controla leitura e resposta. |

## `users`

| Coluna | Tipo | Nulo | Chave/índice | Descrição |
| --- | --- | --- | --- | --- |
| `id` | `BIGINT UNSIGNED` | Não | PK | Identificador da conta. |
| `nome` | `VARCHAR(150)` | Não | — | Nome exibido do usuário. |
| `email` | `VARCHAR(254)` | Não | `uk_users_email` | E-mail único usado no login. |
| `matricula` | `VARCHAR(30)` | Sim | `uk_users_matricula` | Matrícula acadêmica, quando aplicável. |
| `password_hash` | `VARCHAR(255)` | Não | — | Hash produzido por `password_hash()`. |
| `role` | `ENUM` | Não | `idx_users_role_ativo` | `admin`, `servidor` ou `estudante`. |
| `ativo` | `TINYINT(1)` | Não | `idx_users_role_ativo` | Indica se o acesso está habilitado. |
| `created_at`, `updated_at`, `deleted_at` | `DATETIME` | Sim | — | Auditoria e soft delete. |

## `cursos` e `curso_disciplinas`

`cursos.modalidade` diferencia obrigatoriamente `integrado` e `concomitante`. O mesmo nome de curso pode existir em dois registros, pois a grade e a duração podem ser diferentes. `curso_disciplinas` mantém a ordem e a etapa da grade de cada curso.

| Tabela | Colunas específicas | Índices e regras |
| --- | --- | --- |
| `cursos` | `nome`, `slug`, `modalidade`, `descricao_curta`, `descricao_completa`, `carga_horaria_total`, `duracao_texto`, `ativo` | `uk_cursos_slug`; busca por modalidade e ativo. |
| `curso_disciplinas` | `curso_id`, `nome`, `codigo`, `periodo_etapa`, `carga_horaria`, `ementa`, `ordem` | FK para `cursos` com `CASCADE`; índice da grade e unicidade de nome no curso. |

## `turmas`, `estudante_turmas` e `horarios_aula`

`estudante_turmas` é a ponte que permite buscar os horários exclusivamente da turma vinculada ao estudante. O vínculo possui `ativo` para preservar histórico sem expor associações encerradas. `horarios_aula.dia_semana` usa `1` para segunda-feira até `6` para sábado.

| Tabela | Colunas específicas | Índices e regras |
| --- | --- | --- |
| `turmas` | `curso_id`, `codigo`, `turno`, `ano_letivo`, `ativo` | Código único; busca por curso, ano e status; curso não pode ser apagado com turmas. |
| `estudante_turmas` | `user_id`, `turma_id`, `ativo` | Vínculo único; FKs em cascata para usuário e turma. |
| `horarios_aula` | `turma_id`, `disciplina_id`, `docente_nome`, `dia_semana`, `hora_inicio`, `hora_fim`, `sala` | Busca por turma/dia/horário; turma em cascata, disciplina restrita. |

## Notícias e imagens

`noticias` possui status `rascunho` ou `publicado`; listagens públicas devem filtrar por `status = 'publicado'` e `publicado_em`. A categoria não pode ser apagada enquanto houver notícias vinculadas (`ON DELETE RESTRICT`). `noticia_imagens` permite múltiplas imagens e marca uma ou mais como capa por meio de `capa`; a regra de negócio deve garantir uma capa principal por notícia.

## Calendário

`eventos_calendario.tipo` contempla `conselho_classe`, `interseries`, `entrega_notas`, `inicio_aulas`, `entrega_boletins` e `outro`. `visibilidade` separa `publico` e `privado`. Consultas públicas devem sempre filtrar `visibilidade = 'publico'`; autorização para eventos privados será implementada na issue de autenticação/autorização.

## Páginas e mensagens

`paginas_institucionais` guarda conteúdo editável por slug e registra o último editor. `contatos_mensagens` armazena os dados do formulário público e mantém os estados `lida` e `respondida` para o painel administrativo.

## Regras de integridade

| FK | `ON DELETE` | `ON UPDATE` | Motivo |
| --- | --- | --- | --- |
| `curso_disciplinas.curso_id` | `CASCADE` | `CASCADE` | A grade não existe sem o curso. |
| `turmas.curso_id` | `RESTRICT` | `CASCADE` | Impede apagar curso com turma histórica. |
| `estudante_turmas.user_id`, `turma_id` | `CASCADE` | `CASCADE` | O vínculo depende dos dois lados. |
| `horarios_aula.turma_id` | `CASCADE` | `CASCADE` | Horários pertencem à turma. |
| `horarios_aula.disciplina_id` | `RESTRICT` | `CASCADE` | Impede remover disciplina usada na grade horária. |
| `noticias.categoria_id` | `RESTRICT` | `CASCADE` | Preserva a integridade das categorias. |
| `noticias.autor_id` | `SET NULL` | `CASCADE` | Mantém a publicação se o autor for removido. |
| `noticia_imagens.noticia_id` | `CASCADE` | `CASCADE` | Remove a galeria junto da notícia. |
| `eventos_calendario.criado_por` | `SET NULL` | `CASCADE` | Preserva o evento sem o usuário criador. |
| `paginas_institucionais.updated_by` | `SET NULL` | `CASCADE` | Preserva a página sem o último editor. |

## Decisões para as próximas issues

- As migrations devem repetir `ENGINE=InnoDB`, `CHARACTER SET utf8mb4` e `COLLATE utf8mb4_unicode_ci`.
- A regra “uma capa principal por notícia” deve ser garantida no Service/Model, pois o MySQL não expressa diretamente essa restrição com o campo booleano atual.
- A validação de `role` em `estudante_turmas` e a filtragem de eventos privados pertencem às camadas de autorização, não ao DER.
- Uploads devem armazenar somente o caminho relativo em `arquivo_path`; o arquivo físico ficará em `public/uploads/noticias/{ano}/{mes}/`.
