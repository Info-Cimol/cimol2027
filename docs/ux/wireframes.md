# Wireframes

Entrega da issue [UX-02](https://github.com/Info-Cimol/cimol2027/issues/6). São 86 desenhos (58 telas e 28 estados), cada um em 1440 px e em 375 px, separados em 13 fluxos.

## Onde ver

- **Aqui:** cada fluxo traz as telas de computador e de celular, na ordem da tabela. Clique na imagem para ver no tamanho inteiro.
- **No Figma:** página "Wireframes". Cada fluxo tem o próprio botão de apresentar, e os cliques levam de uma tela à outra. O link do arquivo vai na issue.
- **No navegador:** o protótipo da issue [UI-02](https://github.com/Info-Cimol/cimol2027/issues/8) mostra qualquer tela como wireframe com `?wireframe` no fim do endereço. Para voltar, `?final`.

Caixa com um X é imagem, barra cinza é texto corrido e bloco escuro é a ação principal ou o item escolhido. Página comprida continua na coluna ao lado.

O caminho do arquivo é a rota do portal: `admin/noticias/novo.html` é `/admin/noticias/novo`, e o `index.html` de cada pasta é a lista.

## O que a issue pede

| Pedido | Fluxo |
| :--- | :--- |
| Home | Início |
| Catálogo com filtro por modalidade e página do curso com a grade por ano ou semestre | Cursos |
| Notícias com filtros, busca e paginação, e a notícia com galeria | Notícias |
| Calendário em mês e em lista | Calendário |
| Páginas institucionais e contato | A escola e contato |
| Login e recuperação de senha | Entrar |
| Painel do estudante | Estudante |
| Painel do docente, com eventos públicos e privados | Servidor |
| `/admin`: menu fixo e recolhido, listas com busca e filtros, formulários com várias fotos e escolha de quem vê | Os quatro que começam com "Painel" |

## Estados

| Estado | Onde aparece |
| :--- | :--- |
| Vazio | Busca sem resultado, Mês sem evento, Turma sem horários, Filtro sem resultado |
| Erro | Contato com erro, Senha errada, Entrada bloqueada, Senhas diferentes, Notícia com erro, Evento com erro, Choque de horário, Conferir a importação |
| Sucesso | Mensagem enviada, Link enviado, Notícia salva |

## Tabelas no celular

- **Grade do curso:** cada disciplina vira um bloco, sem rolar de lado.
- **Horários:** um dia por vez, em abas de segunda a sábado.
- **Listas do painel:** cada linha vira um bloco, com o nome da coluna ao lado do valor.

## Regra dos 3 cliques

As três regras de [jornadas e permissões](https://github.com/Info-Cimol/cimol2027/issues/5) foram seguidas:

1. A grade aparece na página do curso já aberta no primeiro ano ou semestre.
2. O painel do servidor lista os últimos comunicados, com link para cada um.
3. "Grade" e "Horários" são botões nas listas de cursos e de turmas.

## Os fluxos

### Início

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Início | `index.html` | A sinaleira conta os dias até a próxima data de matrícula. Depois vêm a escolha do curso, como entrar, os projetos, as notícias, o calendário e o museu da sinaleira. |
| Menu aberto | Estado de `index.html` | No computador, "Cursos" abre os oito cursos e as duas modalidades. No celular, o menu ocupa a lateral. "A escola" e "Cursos" abrem em sanfona no site e, no Figma, levam direto à página. |

![Wireframes de computador: Início](wireframes/inicio-computador.png)

![Wireframes de celular: Início](wireframes/inicio-celular.png)

### Cursos

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Catálogo de cursos | `cursos/index.html` | Azul é integrado e dourado é concomitante em todas as telas. O selo de cada cartaz leva direto à página do curso naquela modalidade. |
| Filtro por modalidade | Estado de `cursos/index.html` | O filtro deixa só os cursos que têm a modalidade. O leitor de tela ouve quantos ficaram. |
| O que é o integrado | `cursos/integrado.html` | Mostra um dia de aula na régua das horas e só os cursos do integrado. |
| O que é o concomitante | `cursos/concomitante.html` | O mesmo desenho, com as cores e o dia de aula do concomitante. |
| Curso integrado | `cursos/tecnico-em-informatica-integrado.html` | A grade é por ano, em abas. No celular as disciplinas ficam uma embaixo da outra, sem rolar a tabela de lado. |
| Curso concomitante | `cursos/tecnico-em-informatica-concomitante.html` | A grade é por semestre. O topo dourado e o selo mostram a modalidade antes do texto. |

![Wireframes de computador: Cursos](wireframes/cursos-computador.png)

![Wireframes de celular: Cursos](wireframes/cursos-celular.png)

### Notícias

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Notícias | `noticias/index.html` | Busca por palavra, filtro por categoria e sete notícias por página. A mais nova fica maior. |
| Busca sem resultado | Estado de `noticias/index.html` | Estado vazio: diz o que aconteceu e traz o botão que limpa a busca. |
| Categoria | `noticias/categoria/feiras.html` | A categoria tem endereço próprio, para aparecer no Google e poder ser compartilhada. |
| Notícia com galeria | `noticias/bancos-feitos-na-oficina.html` | Foto de capa, texto em coluna estreita, galeria, botões de compartilhar e outras notícias. |
| Foto ampliada | Estado de `noticias/bancos-feitos-na-oficina.html` | A foto abre por cima da página, com setas, legenda e posição. Fecha com Esc, no X ou clicando fora. |

![Wireframes de computador: Notícias](wireframes/noticias-computador.png)

![Wireframes de celular: Notícias](wireframes/noticias-celular.png)

### Calendário

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Calendário por mês | `calendario.html` | No computador o evento aparece dentro do dia. No celular o dia com evento fica dourado, e a lista do mês vem embaixo. |
| Calendário em lista | Estado de `calendario.html` | A alternância entre mês e lista fica no alto e vale para os dois tamanhos. |
| Evento aberto | Estado de `calendario.html` | O clique no evento mostra o período, a explicação, o tipo e quem vê. |
| Mês sem evento | Estado de `calendario.html` | Estado vazio do filtro por tipo. |

![Wireframes de computador: Calendário](wireframes/calendario-computador.png)

![Wireframes de celular: Calendário](wireframes/calendario-celular.png)

### A escola e contato

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| A escola | `a-escola/index.html` | Porta de entrada das quatro páginas da escola. |
| História e museu | `a-escola/historia.html` | O contador mostra o ano do trecho que está na tela. |
| Infraestrutura | `a-escola/infraestrutura.html` | Fotos com filtro por tipo de espaço. Cada foto abre grande. |
| Foto da escola ampliada | Estado de `a-escola/infraestrutura.html` | A mesma janela da galeria das notícias. |
| Equipe | `a-escola/equipe.html` | Direção, coordenação de cada curso e o contato da secretaria. |
| Documentos | `a-escola/documentos.html` | Busca e filtro por assunto. Cada linha diz o formato e o tamanho do arquivo. |
| Contato | `contato.html` | Formulário com escolha do setor, telefone, endereço e mapa. |
| Contato com erro | Estado de `contato.html` | Erro de validação: um resumo no alto e a explicação embaixo de cada campo. |
| Mensagem enviada | Estado de `contato.html` | Sucesso: a confirmação entra no lugar do formulário. |

![Wireframes de computador: A escola e contato](wireframes/a-escola-e-contato-computador.png)

![Wireframes de celular: A escola e contato](wireframes/a-escola-e-contato-celular.png)

### Entrar

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Entrar | `login.html` | Uma entrada só para os três perfis. Os botões "Só no protótipo" levam à área de cada um. |
| Senha errada | Estado de `login.html` | Erro: a frase é a mesma para conta que não existe, senha errada e conta inativa. O contador mostra quantas tentativas restam. |
| Entrada bloqueada | Estado de `login.html` | Erro: depois de cinco senhas erradas a entrada espera um minuto. O contador mostra os segundos. |
| Recuperar a senha | `recuperar-senha.html` | Pede só o e-mail ou a matrícula. |
| Link enviado | Estado de `recuperar-senha.html` | Sucesso: a resposta não diz se a conta existe. |
| Criar outra senha | `redefinir-senha/token.html` | As três regras acendem enquanto a pessoa digita. |
| Senhas diferentes | Estado de `redefinir-senha/token.html` | Erro de validação no campo que precisa mudar. |
| Link vencido | `redefinir-senha/expirado.html` | Explica o motivo e leva a pedir outro link. |
| Saiu da conta | `sair.html` | Confirma a saída e oferece entrar de novo. |

![Wireframes de computador: Entrar](wireframes/entrar-computador.png)

![Wireframes de celular: Entrar](wireframes/entrar-celular.png)

### Estudante

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Meus horários | `estudante/horarios.html` | A sinaleira mostra a aula de agora. No computador aparece a semana inteira; no celular, um dia por vez, em abas. |
| Menu da conta | Estado de `estudante/horarios.html` | O nome no alto abre a troca de senha, o site e a saída. |
| Turma sem horários | `estudante/sem-horarios.html` | Estado vazio: diz que a secretaria está montando a grade e leva ao calendário da escola. |
| Trocar a senha | `conta/senha.html` | O mesmo formulário serve aos três perfis. |

![Wireframes de computador: Estudante](wireframes/estudante-computador.png)

![Wireframes de celular: Estudante](wireframes/estudante-celular.png)

### Servidor

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Painel do servidor | `servidor/painel.html` | Comunicados novos, prazos da equipe e próximos eventos. O que é só da equipe tem listras e cadeado. |
| Menu da conta | Estado de `servidor/painel.html` | As mesmas opções da conta do estudante. |
| Calendário da equipe | `servidor/calendario.html` | Mostra os eventos públicos e os privados juntos, com a diferença visível em cada um. |
| Só os da equipe | Estado de `servidor/calendario.html` | Filtro por visibilidade: público ou só para a equipe. |
| Comunicados | `servidor/comunicados/index.html` | Lista com busca e filtro. O selo "Novo" marca o que a pessoa ainda não abriu. |
| Comunicado | `servidor/comunicados/1.html` | Texto, arquivos para baixar e os outros comunicados. |

![Wireframes de computador: Servidor](wireframes/servidor-computador.png)

![Wireframes de celular: Servidor](wireframes/servidor-celular.png)

### Painel: início e notícias

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Dashboard | `admin/dashboard.html` | Mensagens para ler, atalhos para criar, os números de cursos, notícias e usuários e os próximos eventos. |
| Menu do painel | Estado de `admin/dashboard.html` | No computador o menu recolhe e deixa só os ícones. No celular ele abre por cima da página. |
| Menu da conta | Estado de `admin/dashboard.html` | Quem administra também chega daqui à área do servidor. |
| Notícias do painel | `admin/noticias/index.html` | Busca, filtros por categoria e situação, destaque e ações por linha. No celular cada linha vira um bloco. |
| Filtro sem resultado | Estado de `admin/noticias/index.html` | Estado vazio das listas do painel. |
| Confirmar a exclusão | Estado de `admin/noticias/index.html` | Excluir sempre pede confirmação e diz o nome do que vai sair. |
| Notícia salva | Estado de `admin/noticias/index.html` | Sucesso: a pessoa volta para a lista e o recado aparece no alto. |
| Nova notícia | `admin/noticias/novo.html` | Texto e fotos à esquerda, publicação à direita. No celular a publicação fica no fim. |
| Várias fotos de uma vez | Estado de `admin/noticias/novo.html` | Cada foto enviada ganha legenda, ordem e a escolha de capa. |
| Notícia com erro | Estado de `admin/noticias/novo.html` | Erro de validação: o que já foi escrito continua no lugar e cada campo diz o que falta. |
| Editar notícia | `admin/noticias/editar.html` | O mesmo formulário, preenchido. |
| Categorias | `admin/noticias/categorias.html` | Cria, renomeia e exclui na mesma tela. A categoria que tem notícias não sai. |

![Wireframes de computador: Painel: início e notícias](wireframes/painel-inicio-e-noticias-computador.png)

![Wireframes de celular: Painel: início e notícias](wireframes/painel-inicio-e-noticias-celular.png)

### Painel: calendário, comunicados e contatos

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Eventos | `admin/calendario/index.html` | A coluna "Quem vê" troca entre público e privado sem sair da lista. |
| Novo evento | `admin/calendario/novo.html` | O seletor de visibilidade é grande e usa listras e cadeado no privado. O tipo do evento sugere quem vê. |
| Evento com erro | Estado de `admin/calendario/novo.html` | Erro de validação: o fim não pode vir antes do começo. |
| Editar evento | `admin/calendario/editar.html` | O mesmo formulário, preenchido. |
| Comunicados do painel | `admin/comunicados/index.html` | Mostra quantos arquivos cada um tem e se está publicado. |
| Novo comunicado | `admin/comunicados/novo.html` | Aviso ou documento. O documento exige pelo menos um arquivo. |
| Editar comunicado | `admin/comunicados/editar.html` | O mesmo formulário, preenchido. |
| Mensagens do site | `admin/contatos/index.html` | Das mais novas para as mais antigas. As que ninguém leu têm um ponto vermelho. |
| Mensagem aberta | `admin/contatos/1.html` | A mensagem inteira, quem escreveu e os botões de responder por e-mail e de marcar como respondida. |

![Wireframes de computador: Painel: calendário, comunicados e contatos](wireframes/painel-calendario-comunicados-e-contatos-computador.png)

![Wireframes de celular: Painel: calendário, comunicados e contatos](wireframes/painel-calendario-comunicados-e-contatos-celular.png)

### Painel: cursos e turmas

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Cursos do painel | `admin/cursos/index.html` | Cada curso tem uma linha por modalidade, com o caminho para a grade. |
| Novo curso | `admin/cursos/novo.html` | Nome, modalidade, textos, carga horária e duração. Depois de criar, a pessoa monta a grade. |
| Editar curso | `admin/cursos/editar.html` | O mesmo formulário, preenchido. |
| Grade do curso | `admin/cursos/grade.html` | Um bloco por ano ou semestre, com as disciplinas na ordem. O contador soma as horas. |
| Nova disciplina | Estado de `admin/cursos/grade.html` | A disciplina entra por uma janela, sem perder a grade de vista. |
| Turmas | `admin/turmas/index.html` | Busca e filtros por curso e turno. Cada linha leva aos horários da turma. |
| Nova turma | `admin/turmas/novo.html` | O código da turma sai sozinho a partir do curso, da etapa, da letra e do ano. |
| Editar turma | `admin/turmas/editar.html` | O mesmo formulário, preenchido. |
| Horários da turma | `admin/turmas/horarios.html` | Um dia por coluna no computador. No celular, um dia por vez, em abas. |
| Choque de horário | Estado de `admin/turmas/horarios.html` | Erro: a janela diz com qual aula o horário bate. |

![Wireframes de computador: Painel: cursos e turmas](wireframes/painel-cursos-e-turmas-computador.png)

![Wireframes de celular: Painel: cursos e turmas](wireframes/painel-cursos-e-turmas-celular.png)

### Painel: usuários e páginas

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Usuários | `admin/usuarios/index.html` | Filtra por perfil e situação. Redefine a senha pela própria lista. |
| Novo usuário | `admin/usuarios/novo.html` | Os campos mudam com o perfil: a turma só aparece para estudante. |
| Editar usuário | `admin/usuarios/editar.html` | O mesmo formulário, preenchido. |
| Importar estudantes | `admin/usuarios/importar.html` | Três passos: baixar o modelo, enviar o arquivo e conferir. |
| Conferir a importação | Estado de `admin/usuarios/importar.html` | Erro: cada linha com problema diz o motivo. Só as certas entram. |
| Páginas | `admin/paginas/index.html` | As páginas fixas da escola que o painel pode editar. |
| Editar página | `admin/paginas/editar.html` | Título, editor de texto e o botão que abre a página no site. |
| Trocar a senha | `conta/senha-admin.html` | Dentro da moldura do painel. |

![Wireframes de computador: Painel: usuários e páginas](wireframes/painel-usuarios-e-paginas-computador.png)

![Wireframes de celular: Painel: usuários e páginas](wireframes/painel-usuarios-e-paginas-celular.png)

### Erros

| Desenho | Arquivo | O que mostra |
| :--- | :--- | :--- |
| Página não existe | `404.html` | Diz o que aconteceu e traz os caminhos mais procurados. |
| Acesso negado | `403.html` | Diz para quem é a página e o que a pessoa pode fazer: voltar, entrar com outra conta ou falar com a secretaria. |

![Wireframes de computador: Erros](wireframes/erros-computador.png)

![Wireframes de celular: Erros](wireframes/erros-celular.png)
