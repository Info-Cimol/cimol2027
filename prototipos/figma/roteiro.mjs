// O que entra no arquivo do Figma: os fluxos, as telas, os estados de cada tela e o clique que leva a cada um.
// Cada entrada vira dois quadros, 1440 e 375.
import { TELAS as TELAS_PUBLICAS } from '../fonte/telas/publicas.mjs';
import { TELAS as TELAS_ACESSO } from '../fonte/telas/acesso.mjs';
import { TELAS as TELAS_ADMIN } from '../fonte/telas/admin.mjs';

const TODAS = [...TELAS_PUBLICAS, ...TELAS_ACESSO, ...TELAS_ADMIN];
export const chave = (t) => (t.estado ? `${t.arquivo}#${t.estado}` : t.arquivo);

const tela = (arquivo, nome, nota, resto) => ({ arquivo, nome, nota, ...resto });
// gatilho: o que a pessoa clica na tela para chegar ao estado. passos: o que o extrator faz para montar o estado (usa AJUDA, de ferramentas/chrome.mjs)
// em: outras telas em que o mesmo gatilho vale, para o menu abrir de qualquer lugar. fecha 'VOLTA': ao fechar, a pessoa volta à tela em que estava
const estado = (arquivo, qual, nome, nota, gatilho, passos, resto) => ({ arquivo, estado: qual, nome, nota, gatilho, passos, ...resto });
// mesmo desenho do modelo, com outro conteúdo: entra na alta fidelidade; nos wireframes, o link leva ao modelo
const iguais = (modelo, filtro) => TODAS.filter((t) => filtro.test(t.arquivo) && t.arquivo !== modelo).map((t) => ({ arquivo: t.arquivo, nome: t.nome || t.titulo.split(' | ')[0], igual: modelo }));

const ENVIA = 'form [type="submit"]';
const INFO = 'cursos/tecnico-em-informatica';
const PERFIS = { '[data-entra^="marina"]': 'estudante/horarios.html', '[data-entra^="rogerio"]': 'servidor/painel.html', '[data-entra^="bianca"]': 'admin/dashboard.html' };
const AMPLIA = ['[data-galeria] a', "clica('[data-galeria] a'); await espera(500);"];
const MENU_ADMIN = (cel) => (cel ? '.topo__menu' : '[data-recolhe]');
const PAINEL = /^(admin|conta\/senha-admin)/; const SITE = /^(?!admin|conta\/senha-admin)/;
const conta = (arquivo, nota, em) => estado(arquivo, 'conta', 'Menu da conta', nota, '.conta', "clica('.conta'); await espera(300);", { janela: true, em: () => em, liga: { '.conta': 'VOLTA' } });

export const FLUXOS = [
  { nome: 'Início', inicio: 'index.html', telas: [
    tela('index.html', 'Início', 'A sinaleira conta os dias até a próxima data de matrícula. Depois vêm a escolha do curso, como entrar, os projetos, as notícias, o calendário e o museu da sinaleira.'),
    estado('index.html', 'menu', 'Menu aberto', 'No computador, "Cursos" abre os oito cursos e as duas modalidades. No celular, o menu ocupa a lateral. "A escola" e "Cursos" abrem em sanfona no site e, aqui, levam direto à página.', (cel) => (cel ? '.topo__menu' : '[aria-controls="submenu-cursos"]'), (cel) => (cel ? "clica('.topo__menu'); await espera(500);" : "clica('[aria-controls=\"submenu-cursos\"]'); await espera(300);"), { janela: true, em: (cel) => cel && SITE, fecha: 'VOLTA', liga: { '[aria-controls="submenu-cursos"]': 'index.html', '.menu-celular li:nth-child(1) summary': 'a-escola/index.html', '.menu-celular li:nth-child(2) summary': 'cursos/index.html' } }),
  ] },
  { nome: 'Cursos', inicio: 'cursos/index.html', telas: [
    tela('cursos/index.html', 'Catálogo de cursos', 'Azul é integrado e dourado é concomitante em todas as telas. O selo de cada cartaz leva direto à página do curso naquela modalidade.'),
    estado('cursos/index.html', 'concomitante', 'Filtro por modalidade', 'O filtro deixa só os cursos que têm a modalidade. O leitor de tela ouve quantos ficaram.', '[name="modalidade"][value="concomitante"]', "poe('[name=\"modalidade\"][value=\"concomitante\"]', true); await espera(300);", { liga: { '[name="modalidade"][value=""]': 'cursos/index.html' } }),
    tela('cursos/integrado.html', 'O que é o integrado', 'Mostra um dia de aula na régua das horas e só os cursos do integrado.'),
    tela('cursos/concomitante.html', 'O que é o concomitante', 'O mesmo desenho, com as cores e o dia de aula do concomitante.'),
    tela(`${INFO}-integrado.html`, 'Curso integrado', 'A grade é por ano, em abas. No celular as disciplinas ficam uma embaixo da outra, sem rolar a tabela de lado.'),
    tela(`${INFO}-concomitante.html`, 'Curso concomitante', 'A grade é por semestre. O topo dourado e o selo mostram a modalidade antes do texto.'),
    ...iguais(`${INFO}-integrado.html`, /^cursos\/tecnico-.*-integrado/), ...iguais(`${INFO}-concomitante.html`, /^cursos\/tecnico-.*-concomitante/),
  ] },
  { nome: 'Notícias', inicio: 'noticias/index.html', telas: [
    tela('noticias/index.html', 'Notícias', 'Busca por palavra, filtro por categoria e sete notícias por página. A mais nova fica maior.'),
    estado('noticias/index.html', 'vazia', 'Busca sem resultado', 'Estado vazio: diz o que aconteceu e traz o botão que limpa a busca.', '[name="busca"]', "poe('[name=\"busca\"]', 'aula de natação'); await espera(300);"),
    tela('noticias/categoria/feiras.html', 'Categoria', 'A categoria tem endereço próprio, para aparecer no Google e poder ser compartilhada.'),
    tela('noticias/bancos-feitos-na-oficina.html', 'Notícia com galeria', 'Foto de capa, texto em coluna estreita, galeria, botões de compartilhar e outras notícias.'),
    estado('noticias/bancos-feitos-na-oficina.html', 'foto', 'Foto ampliada', 'A foto abre por cima da página, com setas, legenda e posição. Fecha com Esc, no X ou clicando fora.', ...AMPLIA),
    ...iguais('noticias/categoria/feiras.html', /^noticias\/categoria\//), ...iguais('noticias/bancos-feitos-na-oficina.html', /^noticias\/(?!index|categoria)/),
    estado('noticias/eletronica-monta-robo-seguidor-de-linha.html', 'foto', 'Foto ampliada', '', ...AMPLIA, { igual: 'noticias/bancos-feitos-na-oficina.html#foto' }),
  ] },
  { nome: 'Calendário', inicio: 'calendario.html', telas: [
    tela('calendario.html', 'Calendário por mês', 'No computador o evento aparece dentro do dia. No celular o dia com evento fica dourado, e a lista do mês vem embaixo.'),
    estado('calendario.html', 'lista', 'Calendário em lista', 'A alternância entre mês e lista fica no alto e vale para os dois tamanhos.', '[name="vista"][value="lista"]', "poe('[name=\"vista\"][value=\"lista\"]', true); await espera(300);", { liga: { '[name="vista"][value="mes"]': 'calendario.html' } }),
    estado('calendario.html', 'evento', 'Evento aberto', 'O clique no evento mostra o período, a explicação, o tipo e quem vê.', '[data-evento]', "clica('[data-evento]'); await espera(300);"),
    estado('calendario.html', 'vazio', 'Mês sem evento', 'Estado vazio do filtro por tipo.', '[name="tipo"]', "poe('[name=\"tipo\"]', 'interseries'); await espera(300);"),
  ] },
  { nome: 'A escola e contato', inicio: 'a-escola/index.html', telas: [
    tela('a-escola/index.html', 'A escola', 'Porta de entrada das quatro páginas da escola.'),
    tela('a-escola/historia.html', 'História e museu', 'O contador mostra o ano do trecho que está na tela.'),
    tela('a-escola/infraestrutura.html', 'Infraestrutura', 'Fotos com filtro por tipo de espaço. Cada foto abre grande.'),
    estado('a-escola/infraestrutura.html', 'foto', 'Foto da escola ampliada', 'A mesma janela da galeria das notícias.', ...AMPLIA),
    tela('a-escola/equipe.html', 'Equipe', 'Direção, coordenação de cada curso e o contato da secretaria.'),
    tela('a-escola/documentos.html', 'Documentos', 'Busca e filtro por assunto. Cada linha diz o formato e o tamanho do arquivo.'),
    tela('contato.html', 'Contato', 'Formulário com escolha do setor, telefone, endereço e mapa.'),
    estado('contato.html', 'erro', 'Contato com erro', 'Erro de validação: um resumo no alto e a explicação embaixo de cada campo.', ENVIA, `clica('${ENVIA}'); await espera(200);`, { liga: { [ENVIA]: 'contato.html#enviada' } }),
    estado('contato.html', 'enviada', 'Mensagem enviada', 'Sucesso: a confirmação entra no lugar do formulário.', null, `poe('[name="nome"]', 'Pessoa Exemplo'); poe('[name="email"]', 'pessoa@exemplo.com'); poe('[name="setor"]', $('[name="setor"]').options[1].value); poe('[name="mensagem"]', 'Mensagem de exemplo.'); clica('${ENVIA}'); await espera(300);`),
  ] },
  { nome: 'Entrar', inicio: 'login.html', telas: [
    tela('login.html', 'Entrar', 'Uma entrada só para os três perfis. Os botões "Só no protótipo" levam à área de cada um.', { atalhos: true, liga: PERFIS }),
    estado('login.html', 'erro', 'Senha errada', 'Erro: a frase é a mesma para conta que não existe, senha errada e conta inativa. O contador mostra quantas tentativas restam.', `${ENVIA}, [data-simula="erro"]`, "clica('[data-simula=\"erro\"]'); await espera(300);", { atalhos: true, liga: { ...PERFIS, [ENVIA]: 'estudante/horarios.html' } }),
    estado('login.html', 'bloqueado', 'Entrada bloqueada', 'Erro: depois de cinco senhas erradas a entrada espera um minuto. O contador mostra os segundos.', '[data-simula="bloqueio"]', "clica('[data-simula=\"bloqueio\"]'); await espera(300);", { atalhos: true, liga: PERFIS }),
    tela('recuperar-senha.html', 'Recuperar a senha', 'Pede só o e-mail ou a matrícula.'),
    estado('recuperar-senha.html', 'enviado', 'Link enviado', 'Sucesso: a resposta não diz se a conta existe.', ENVIA, `poe('[name="conta"]', 'marina@exemplo.com'); clica('${ENVIA}'); await espera(300);`, { atalhos: true }),
    tela('redefinir-senha/token.html', 'Criar outra senha', 'As três regras acendem enquanto a pessoa digita.'),
    estado('redefinir-senha/token.html', 'erro', 'Senhas diferentes', 'Erro de validação no campo que precisa mudar.', ENVIA, `poe('[name="nova"]', 'oficina2027'); poe('[name="repete"]', 'oficina2026'); clica('${ENVIA}'); await espera(200);`),
    tela('redefinir-senha/expirado.html', 'Link vencido', 'Explica o motivo e leva a pedir outro link.'),
    tela('sair.html', 'Saiu da conta', 'Confirma a saída e oferece entrar de novo.'),
  ] },
  { nome: 'Estudante', inicio: 'estudante/horarios.html', telas: [
    tela('estudante/horarios.html', 'Meus horários', 'A sinaleira mostra a aula de agora. No computador aparece a semana inteira; no celular, um dia por vez, em abas.'),
    conta('estudante/horarios.html', 'O nome no alto abre a troca de senha, o site e a saída.', /^(estudante|conta\/senha\.)/),
    tela('estudante/sem-horarios.html', 'Turma sem horários', 'Estado vazio: diz que a secretaria está montando a grade e leva ao calendário da escola.'),
    tela('conta/senha.html', 'Trocar a senha', 'O mesmo formulário serve aos três perfis.'),
  ] },
  { nome: 'Servidor', inicio: 'servidor/painel.html', telas: [
    tela('servidor/painel.html', 'Painel do servidor', 'Comunicados novos, prazos da equipe e próximos eventos. O que é só da equipe tem listras e cadeado.'),
    conta('servidor/painel.html', 'As mesmas opções da conta do estudante.', /^(servidor|conta\/senha-servidor)/),
    tela('servidor/calendario.html', 'Calendário da equipe', 'Mostra os eventos públicos e os privados juntos, com a diferença visível em cada um.'),
    estado('servidor/calendario.html', 'privado', 'Só os da equipe', 'Filtro por visibilidade: público ou só para a equipe.', '[name="visibilidade"][value="privado"]', "poe('[name=\"visibilidade\"][value=\"privado\"]', true); await espera(300);", { liga: { '[name="visibilidade"][value=""]': 'servidor/calendario.html' } }),
    tela('servidor/comunicados/index.html', 'Comunicados', 'Lista com busca e filtro. O selo "Novo" marca o que a pessoa ainda não abriu.'),
    tela('servidor/comunicados/1.html', 'Comunicado', 'Texto, arquivos para baixar e os outros comunicados.'),
    ...iguais('servidor/comunicados/1.html', /^servidor\/comunicados\/\d/), ...iguais('conta/senha.html', /^conta\/senha-servidor/),
  ] },
  { nome: 'Painel: início e notícias', inicio: 'admin/dashboard.html', telas: [
    tela('admin/dashboard.html', 'Dashboard', 'Mensagens para ler, atalhos para criar, os números de cursos, notícias e usuários e os próximos eventos.'),
    estado('admin/dashboard.html', 'menu', 'Menu do painel', 'No computador o menu recolhe e deixa só os ícones. No celular ele abre por cima da página.', MENU_ADMIN, (cel) => (cel ? "clica('.topo__menu'); await espera(500);" : "clica('[data-recolhe]'); await espera(300);"), { janela: true, em: (cel) => cel && PAINEL, fecha: 'VOLTA', liga: { '[data-recolhe]': 'admin/dashboard.html' } }),
    conta('admin/dashboard.html', 'Quem administra também chega daqui à área do servidor.', PAINEL),
    tela('admin/noticias/index.html', 'Notícias do painel', 'Busca, filtros por categoria e situação, destaque e ações por linha. No celular cada linha vira um bloco.'),
    estado('admin/noticias/index.html', 'vazia', 'Filtro sem resultado', 'Estado vazio das listas do painel.', '[name="busca"]', "poe('[name=\"busca\"]', 'natação'); await espera(300);"),
    estado('admin/noticias/index.html', 'excluir', 'Confirmar a exclusão', 'Excluir sempre pede confirmação e diz o nome do que vai sair.', '[data-exclui]', "clica('[data-exclui]'); await espera(300);", { liga: { '[data-confirma]': 'admin/noticias/index.html' } }),
    estado('admin/noticias/index.html', 'salva', 'Notícia salva', 'Sucesso: a pessoa volta para a lista e o recado aparece no alto.', null, ["window.CIMOL.guardaRecado('Notícia publicada.'); location.reload();", '']),
    tela('admin/noticias/novo.html', 'Nova notícia', 'Texto e fotos à esquerda, publicação à direita. No celular a publicação fica no fim.'),
    estado('admin/noticias/novo.html', 'fotos', 'Várias fotos de uma vez', 'Cada foto enviada ganha legenda, ordem e a escolha de capa.', '.envio', "poe('[name=\"titulo\"]', 'Bancos feitos na oficina vão para o pátio');", { arquivos: ['[data-galeria] input[type="file"]', 'assets/img/noticias/oficina-de-moveis-700.webp', 'assets/img/escola/oficina.webp', 'assets/img/noticias/design-de-moveis-640.webp'] }),
    estado('admin/noticias/novo.html', 'erro', 'Notícia com erro', 'Erro de validação: o que já foi escrito continua no lugar e cada campo diz o que falta.', '[data-botao-publicar]', "clica('[data-botao-publicar]'); await espera(300);", { liga: { '[data-botao-publicar]': 'admin/noticias/index.html#salva' } }),
    tela('admin/noticias/editar.html', 'Editar notícia', 'O mesmo formulário, preenchido.'),
    tela('admin/noticias/categorias.html', 'Categorias', 'Cria, renomeia e exclui na mesma tela. A categoria que tem notícias não sai.'),
  ] },
  { nome: 'Painel: calendário, comunicados e contatos', inicio: 'admin/calendario/index.html', telas: [
    tela('admin/calendario/index.html', 'Eventos', 'A coluna "Quem vê" troca entre público e privado sem sair da lista.'),
    tela('admin/calendario/novo.html', 'Novo evento', 'O seletor de visibilidade é grande e usa listras e cadeado no privado. O tipo do evento sugere quem vê.'),
    estado('admin/calendario/novo.html', 'erro', 'Evento com erro', 'Erro de validação: o fim não pode vir antes do começo.', ENVIA, `poe('[name="titulo"]', 'Conselho de Classe'); poe('[name="tipo"]', 'conselho'); poe('[name="data_inicio"]', '2027-05-10'); poe('[name="data_fim"]', '2027-05-09'); clica('${ENVIA}'); await espera(300);`),
    tela('admin/calendario/editar.html', 'Editar evento', 'O mesmo formulário, preenchido.'),
    tela('admin/comunicados/index.html', 'Comunicados do painel', 'Mostra quantos arquivos cada um tem e se está publicado.'),
    tela('admin/comunicados/novo.html', 'Novo comunicado', 'Aviso ou documento. O documento exige pelo menos um arquivo.'),
    tela('admin/comunicados/editar.html', 'Editar comunicado', 'O mesmo formulário, preenchido.'),
    tela('admin/contatos/index.html', 'Mensagens do site', 'Das mais novas para as mais antigas. As que ninguém leu têm um ponto vermelho.'),
    tela('admin/contatos/1.html', 'Mensagem aberta', 'A mensagem inteira, quem escreveu e os botões de responder por e-mail e de marcar como respondida.'),
    ...iguais('admin/contatos/1.html', /^admin\/contatos\/\d/),
  ] },
  { nome: 'Painel: cursos e turmas', inicio: 'admin/cursos/index.html', telas: [
    tela('admin/cursos/index.html', 'Cursos do painel', 'Cada curso tem uma linha por modalidade, com o caminho para a grade.'),
    tela('admin/cursos/novo.html', 'Novo curso', 'Nome, modalidade, textos, carga horária e duração. Depois de criar, a pessoa monta a grade.'),
    tela('admin/cursos/editar.html', 'Editar curso', 'O mesmo formulário, preenchido.'),
    tela('admin/cursos/grade.html', 'Grade do curso', 'Um bloco por ano ou semestre, com as disciplinas na ordem. O contador soma as horas.'),
    estado('admin/cursos/grade.html', 'disciplina', 'Nova disciplina', 'A disciplina entra por uma janela, sem perder a grade de vista.', '[data-nova]', "clica('[data-nova]'); await espera(300);", { liga: { '[data-botao-disciplina]': 'admin/cursos/grade.html' } }),
    tela('admin/turmas/index.html', 'Turmas', 'Busca e filtros por curso e turno. Cada linha leva aos horários da turma.'),
    tela('admin/turmas/novo.html', 'Nova turma', 'O código da turma sai sozinho a partir do curso, da etapa, da letra e do ano.'),
    tela('admin/turmas/editar.html', 'Editar turma', 'O mesmo formulário, preenchido.'),
    tela('admin/turmas/horarios.html', 'Horários da turma', 'Um dia por coluna no computador. No celular, um dia por vez, em abas.'),
    estado('admin/turmas/horarios.html', 'choque', 'Choque de horário', 'Erro: a janela diz com qual aula o horário bate.', '[data-nova-aula="0"]', "clica('[data-nova-aula=\"0\"]'); poe('[name=\"de\"]', '07:30'); poe('[name=\"ate\"]', '08:20'); poe('[name=\"nome\"]', $('[name=\"nome\"]').options[1].value); poe('[name=\"prof\"]', 'Prof. Exemplo'); clica('[data-botao-aula]'); await espera(300);", { liga: { '[data-botao-aula]': 'admin/turmas/horarios.html' } }),
  ] },
  { nome: 'Painel: usuários e páginas', inicio: 'admin/usuarios/index.html', telas: [
    tela('admin/usuarios/index.html', 'Usuários', 'Filtra por perfil e situação. Redefine a senha pela própria lista.'),
    tela('admin/usuarios/novo.html', 'Novo usuário', 'Os campos mudam com o perfil: a turma só aparece para estudante.'),
    tela('admin/usuarios/editar.html', 'Editar usuário', 'O mesmo formulário, preenchido.'),
    tela('admin/usuarios/importar.html', 'Importar estudantes', 'Três passos: baixar o modelo, enviar o arquivo e conferir.'),
    estado('admin/usuarios/importar.html', 'erros', 'Conferir a importação', 'Erro: cada linha com problema diz o motivo. Só as certas entram.', '.envio', "clica('[data-exemplo-csv]'); await espera(400);", { liga: { '[data-importar]': 'admin/usuarios/index.html' } }),
    tela('admin/paginas/index.html', 'Páginas', 'As páginas fixas da escola que o painel pode editar.'),
    tela('admin/paginas/editar.html', 'Editar página', 'Título, editor de texto e o botão que abre a página no site.'),
    tela('conta/senha-admin.html', 'Trocar a senha', 'Dentro da moldura do painel.'),
  ] },
  { nome: 'Erros', inicio: '404.html', telas: [
    tela('404.html', 'Página não existe', 'Diz o que aconteceu e traz os caminhos mais procurados.'),
    tela('403.html', 'Acesso negado', 'Diz para quem é a página e o que a pessoa pode fazer: voltar, entrar com outra conta ou falar com a secretaria.'),
  ] },
];

// todas as telas do protótipo precisam estar em algum fluxo
const usadas = new Set(FLUXOS.flatMap((f) => f.telas.map((t) => t.arquivo))); const faltam = TODAS.filter((t) => !usadas.has(t.arquivo)).map((t) => t.arquivo);
if (faltam.length) throw new Error(`telas fora do roteiro: ${faltam.join(', ')}`);
export const MODELO = Object.fromEntries(FLUXOS.flatMap((f) => f.telas).filter((t) => t.igual).map((t) => [chave(t), t.igual]));

// blocos do guia sem fila de estados: [o que vira componente, nome da propriedade, nome de cada variante]. Sem os nomes, vale o texto da peça
export const VARIANTES = {
  'Sinaleira com contador': ['.sinaleira', 'Luz', ['Verde', 'Amarela', 'Vermelha']],
  'Data no quadrado dourado': ['.data', 'Tipo', ['Dia e mês', 'Com o ano', 'Sem o dia', 'Só para a equipe']],
  Bancada: ['.guia__bancada'], Lema: ['.lema'],
  Tamanhos: ['.botao', 'Tamanho', ['Normal', 'Pequeno', 'Só ícone', 'Com ícone']],
  'Escolha em blocos': ['.escolha'], 'Teste a validação': ['.formulario'],
  Modalidade: ['.selo', 'Tipo'], Visibilidade: ['.selo', 'Tipo'], 'Situação': ['.selo', 'Tipo'], 'Categoria de notícia': ['.selo', 'Tipo'], 'Tipo de evento': ['.selo', 'Tipo'],
  'Notícia': ['.noticia:first-child'], Curso: ['.cartaz', 'Fundo', ['Dourado', 'Azul', 'Azul-noite']],
  'Evento, documento e comunicado': ['.evento, .arquivo', 'Tipo', ['Evento', 'Evento da equipe', 'Documento', 'Comunicado']],
  Aviso: ['.aviso', 'Tipo', ['Sucesso', 'Informação', 'Alerta', 'Erro']], Recado: ['.recado'], Vazio: ['.vazio'],
  Migalhas: ['.migalhas'], 'Rodapé': ['.rodape'], Janela: ['.janela'], Galeria: ['.galeria'], 'Mês e lista': ['.calendario'],
  Aula: ['.dias__aula', 'Tipo', ['Curso técnico', 'Ensino Médio', 'Agora']],
};
// molduras que viram componentes no Figma, além das peças do guia: [seletor, nome, variante em 1440, variante em 375]
export const PECAS = {
  'design-system.html': [['.guia__tabelas > :first-child > *', 'Tabelas/Tabela', 'Computador'], ['.guia__tabelas > :last-child > *', 'Tabelas/Tabela', 'Celular']],
  'noticias/index.html': [['.topo', 'Navegação/Topo do site', 'Computador', 'Celular']],
  'servidor/painel.html': [['.topo', 'Navegação/Topo da área restrita', 'Computador', 'Celular']],
  'admin/dashboard.html': [['.barra', 'Navegação/Topo do painel', 'Computador', 'Celular'], ['.lateral__dentro', 'Navegação/Menu do painel', 'Aberto']],
  'admin/dashboard.html#menu': [['.lateral__dentro', 'Navegação/Menu do painel', 'Recolhido', 'Celular']],
};

// o plano grátis do Figma aceita três páginas por arquivo
export const PAGINAS = [
  { nome: 'Wireframes', wireframe: true, fluxos: FLUXOS.map((f) => ({ ...f, telas: f.telas.filter((t) => !t.igual) })) },
  { nome: 'Design system', fluxos: [{ nome: 'Guia de estilo', inicio: 'design-system.html', telas: [tela('design-system.html', 'Guia de estilo', 'Cores, letras, espaços, grade e todos os componentes com os estados.')] }] },
  { nome: 'Alta fidelidade', fluxos: FLUXOS },
];
