// Entrada (login, senhas, saída), áreas do estudante e do servidor e páginas de erro.
// Todos os nomes, horários e comunicados são de exemplo.
import { EVENTOS, TURMA, PERIODOS, DIAS, HORARIOS, COMUNICADOS } from '../dados.mjs';
import { h, icone, dataLonga, botao, envia, selo, seloModo, seloVisivel, aviso, vazio, migalhas, campo, filtros, atomo, sinaleira, quando, linhaEvento, dadosCalendario, ICONES_CAL } from '../pecas.mjs';
import { PERFIS, molduraRestrita as area } from '../molduras.mjs';
import { filtrosCalendario } from './publicas.mjs';

// o dia em que o protótipo "acontece": uma quarta de aula, com prazos e comunicados por perto
export const HOJE = '2027-03-10';
const DIA = 86400000;
export const faltam = (iso) => Math.round((Date.parse(iso) - Date.parse(HOJE)) / DIA);
const emDias = (n) => (n === 1 ? '1 dia' : `${n} dias`);

const SO_PROTOTIPO = (corpo) => h`<div class="so-prototipo"><p>Só no protótipo</p>${corpo}</div>`;

// ------------------------------------------------------------------ entrada: a sinaleira mostra se dá para entrar
const LEMA = '<p class="lema acesso__lema"><span>Tecnicamente,</span><span>sua melhor</span><span>opção.</span></p>';
const entrada = ({ luz, corpo }) => h`
<div class="acesso">
  <div class="acesso__marca fundo-azul">${atomo('acesso__atomo')}
    <a class="marca marca--clara" href="~/index.html" translate="no" aria-label="CIMOL, página inicial"><img src="~/assets/img/marca/brasao.svg" alt="" width="40" height="54"><span>CIMOL</span></a>
    ${sinaleira({ classe: 'sinaleira--poste', ...luz, dados: 'data-luz-acesso' })}
    ${LEMA}
    <div class="bancada acesso__bancada"></div>
  </div>
  <main class="acesso__lado" id="conteudo" tabindex="-1"><div class="acesso__caixa">${corpo}</div></main>
</div>`;
const CONTAS = JSON.stringify(Object.fromEntries(Object.values(PERFIS).map((p) => [p.email, p.inicio.replace('~/', '')]).concat([['2027001', 'estudante/horarios.html'], ['S-0142', 'servidor/painel.html']]))).replaceAll('"', '&quot;');

const login = () => entrada({
  luz: { estado: 'verde', frase: 'Pode entrar', nota: 'Estudantes, docentes e funcionários usam a mesma entrada.' },
  corpo: h`<h1>Entrar</h1>
    <div data-motivo="entrar" hidden>${aviso('info', 'Entre com a sua conta para abrir essa página.')}</div>
    <div data-motivo="senha" hidden>${aviso('sucesso', '<strong>Senha trocada.</strong> Entre com a senha nova.')}</div>
    <div role="alert" data-erro-login hidden>${aviso('erro', '<span data-texto-erro></span>')}</div>
    <form class="acesso__form" data-valida data-login data-contas="${CONTAS}">
      ${campo('E-mail ou matrícula', { nome: 'conta', extra: 'autocomplete="username" autocapitalize="none" spellcheck="false"', erro: 'Digite o seu e-mail ou a sua matrícula.' })}
      ${campo('Senha', { nome: 'senha', tipo: 'password', extra: 'autocomplete="current-password"', erro: 'Digite a sua senha.' })}
      <p><a class="link" href="~/recuperar-senha.html">Esqueci a senha</a></p>
      ${envia('Entrar', 'primario botao--largo')}
    </form>
    <p class="acesso__ajuda">Ainda não tem conta? <a class="link" href="~/contato.html">Peça na secretaria</a>.</p>
    ${SO_PROTOTIPO(h`<div class="acoes">${Object.values(PERFIS).map((p) => `<button class="botao botao--secundario botao--pequeno" type="button" data-entra="${p.email}">${p.papel === 'Docente' ? 'Servidor' : p.papel}</button>`)}</div><div class="acoes"><button class="botao botao--fantasma botao--pequeno" type="button" data-simula="erro">Senha errada</button><button class="botao botao--fantasma botao--pequeno" type="button" data-simula="bloqueio">5 tentativas</button></div>`)}`,
});

const recuperar = () => entrada({
  luz: { estado: 'amarelo', frase: 'Esqueceu a senha?', nota: 'O link chega no seu e-mail.' },
  corpo: h`<h1>Recuperar a senha</h1>
    <form class="acesso__form" data-valida data-sucesso="mandado" data-recupera>
      <p class="apoio">Digite o e-mail ou a matrícula da sua conta. Mandamos um link para você criar outra senha.</p>
      ${campo('E-mail ou matrícula', { nome: 'conta', extra: 'autocomplete="username" autocapitalize="none" spellcheck="false"', erro: 'Digite o seu e-mail ou a sua matrícula.' })}
      ${envia('Mandar o link', 'primario botao--largo')}
    </form>
    <div class="enviada" id="mandado" tabindex="-1" hidden>${aviso('sucesso', '<strong>Veja o seu e-mail.</strong> Se existir uma conta com esse dado, o link chega em alguns minutos. Ele vale por 1 hora.')}<p class="apoio">Não chegou? Olhe a caixa de spam ou <a class="link" href="~/recuperar-senha.html">peça outro link</a>.</p>${SO_PROTOTIPO(`<div class="acoes">${botao('Abrir o link do e-mail', '~/redefinir-senha/token.html', 'secundario botao--pequeno')}${botao('Abrir um link vencido', '~/redefinir-senha/expirado.html', 'fantasma botao--pequeno')}</div>`)}</div>
    <p class="acesso__ajuda"><a class="link" href="~/login.html">Voltar para a entrada</a></p>`,
});

// as regras acendem enquanto a pessoa digita
const REGRAS = `<ul class="regras lista-limpa" data-regras>${[['tamanho', '8 caracteres ou mais'], ['letra', 'Pelo menos uma letra'], ['numero', 'Pelo menos um número']].map(([k, t]) => `<li data-regra="${k}">${icone('check-lg')}${t}</li>`).join('')}</ul>`;
export const novaSenha = () => h`${campo('Senha nova', { nome: 'nova', tipo: 'password', extra: 'autocomplete="new-password" minlength="8" pattern="(?=.*[A-Za-zÀ-ÿ])(?=.*[0-9]).+"', erro: 'A senha precisa seguir as três regras.' })}
      ${REGRAS}
      ${campo('Repita a senha nova', { nome: 'repete', tipo: 'password', extra: 'autocomplete="new-password" data-igual="nova"', erro: 'As duas senhas precisam ser iguais.' })}`;
const redefinir = () => entrada({
  luz: { estado: 'verde', frase: 'minutos para usar este link', nota: 'Depois disso, é preciso pedir outro.', numero: '58' },
  corpo: h`<h1>Criar outra senha</h1>
    <form class="acesso__form" data-valida data-destino="../login.html?motivo=senha">${novaSenha()}${envia('Salvar a senha', 'primario botao--largo')}</form>
    <p class="acesso__ajuda"><a class="link" href="~/login.html">Voltar para a entrada</a></p>`,
});
const expirado = () => entrada({
  luz: { estado: 'vermelho', frase: 'Este link venceu', nota: 'Cada link vale por 1 hora e só pode ser usado uma vez.', numero: '00' },
  corpo: h`<h1>Este link não vale mais</h1><p class="destaque">Peça outro e use em até 1 hora.</p><div class="acoes">${botao('Pedir outro link', '~/recuperar-senha.html')}${botao('Voltar para a entrada', '~/login.html', 'secundario')}</div>`,
});
const saiu = () => entrada({
  luz: { estado: 'vermelho', frase: 'Sessão encerrada', nota: 'Os seus dados não ficam neste aparelho.' },
  corpo: h`<h1>Você saiu</h1><p class="destaque">Para voltar, entre de novo com a sua conta.</p><div class="acoes">${botao('Entrar de novo', '~/login.html')}${botao('Ir para o site', '~/index.html', 'secundario')}</div>`,
});

const trocarSenha = (perfil) => area(perfil, '', h`<section class="secao"><div class="container estreito"><h1>Trocar a senha</h1>
  <form class="acesso__form" data-valida data-recado="Senha trocada." data-destino="${PERFIS[perfil].inicio}">
    ${campo('Senha atual', { nome: 'atual', tipo: 'password', extra: 'autocomplete="current-password"', erro: 'Digite a senha que você usa hoje.' })}
    ${novaSenha()}
    <div class="acoes">${envia('Trocar a senha')}${botao('Cancelar', PERFIS[perfil].inicio, 'secundario')}</div>
  </form></div></section>`);

// ------------------------------------------------------------------ estudante: horários
// junta períodos seguidos da mesma matéria; o intervalo fica entre o 2º e o 3º período
export const juntaAulas = (dias) => dias.map((dia) => [[0, 1], [2, 3, 4]].flatMap((ps) => ps.reduce((r, p) => {
  const a = dia[p]; const u = r.at(-1);
  if (!a) return r;
  if (u && u.nome === a[0] && u.fim === p - 1) { u.fim = p; [, u.ate] = PERIODOS[p]; } else r.push({ nome: a[0], prof: a[1], sala: a[2], tecnico: !!a[3], ini: p, fim: p, de: PERIODOS[p][0], ate: PERIODOS[p][1] });
  return r;
}, [])));
const AULAS = juntaAulas(HORARIOS);
const aula = (a) => `<strong>${a.nome}</strong><span>${a.sala}</span><span>${a.prof}</span>`;
const horarios = () => area('estudante', 'horarios', h`
<section class="cabeca-area fundo-azul">${atomo('cabeca-area__atomo')}<div class="container cabeca-area__palco">
  <div class="cabeca-area__texto"><h1>Meus horários</h1><p class="destaque">${TURMA.curso}, ${TURMA.etapa}</p><p class="cabeca-area__selos">${seloModo(TURMA.modalidade)}<span class="selo">Turma ${TURMA.codigo}</span><span class="selo">${TURMA.turno}</span></p></div>
  <div class="agora" data-relogio>${sinaleira({ classe: 'sinaleira--agora', estado: 'verde', frase: 'Aula em andamento', nota: 'Veja a matéria marcada na grade.' })}<p class="visually-hidden" role="status" data-agora-voz></p></div>
</div></section>
<section class="secao secao--curta" aria-labelledby="semana"><div class="container">
  ${SO_PROTOTIPO(filtros('momento', 'Mudar a hora mostrada', [['2027-03-10T07:12', 'Quarta, 7h12'], ['2027-03-10T08:47', 'Quarta, 8h47'], ['2027-03-10T09:16', 'Intervalo'], ['2027-03-11T10:40', 'Quinta, 10h40'], ['2027-03-10T12:20', 'Depois da aula'], ['2027-03-14T10:00', 'Domingo']], '2027-03-10T08:47').replace('data-filtro="momento"', 'data-momento'))}
  <div class="cabeca-secao"><h2 id="semana">Semana</h2><button class="botao botao--secundario botao--pequeno" type="button" data-imprime>${icone('printer')}Imprimir</button></div>
  <ul class="legenda lista-limpa"><li class="legenda__tecnico">Matérias do curso técnico</li><li class="legenda__comum">Matérias do Ensino Médio</li><li class="legenda__agora">Agora</li></ul>
  <table class="semana"><caption class="visually-hidden">Horários da turma ${TURMA.codigo}, de segunda a sábado</caption>
    <thead><tr><th scope="col"><span class="visually-hidden">Período</span></th>${DIAS.map((d, i) => `<th scope="col" data-coluna="${i}">${d}</th>`)}</tr></thead>
    <tbody>${PERIODOS.map(([de, ate], p) => h`${p === 2 && `<tr class="semana__intervalo"><th scope="row">9h10</th><td colspan="6">Intervalo até 9h25</td></tr>`}<tr><th scope="row">${de}<span>${ate}</span></th>${AULAS.map((dia, d) => { const i = dia.findIndex((x) => x.ini <= p && x.fim >= p); const a = dia[i]; return !a ? '<td class="semana__livre"><span class="visually-hidden">Sem aula</span></td>' : a.ini === p ? `<td class="semana__aula${a.tecnico ? ' semana__aula--tecnica' : ''}"${a.fim > a.ini ? ` rowspan="${a.fim - a.ini + 1}"` : ''} data-aula="${d}-${i}">${aula(a)}</td>` : ''; })}</tr>`)}</tbody></table>
  <div class="dias"><div class="abas" role="tablist" aria-label="Dia da semana">${DIAS.map((d, i) => `<button class="abas__aba" type="button" role="tab" id="aba-${i}" aria-controls="dia-${i}" aria-selected="${i === 2}">${d.slice(0, 3)}</button>`)}</div>
    ${AULAS.map((dia, d) => h`<ol class="dias__lista lista-limpa" role="tabpanel" id="dia-${d}" aria-labelledby="aba-${d}" tabindex="0">${dia.map((a, i) => h`${i > 0 && a.ini === 2 && dia[i - 1].fim === 1 && '<li class="dias__intervalo">Intervalo, 9h10 às 9h25</li>'}<li class="dias__aula${a.tecnico && ' dias__aula--tecnica'}" data-aula="${d}-${i}"><span class="dias__hora">${a.de}<span>${a.ate}</span></span><span class="dias__materia">${aula(a)}</span></li>`)}</ol>`)}</div>
</div></section>
<section class="secao secao--curta fundo-nevoa" aria-labelledby="datas"><div class="container"><div class="cabeca-secao"><h2 id="datas">Próximas datas</h2>${botao('Abrir o calendário', '~/calendario.html', 'secundario')}</div>
  <ol class="proximas lista-limpa">${EVENTOS.filter((e) => !e.privado && e.de >= HOJE).slice(0, 3).map((e) => linhaEvento(e))}</ol></div></section>
<script type="application/json" data-aulas>${JSON.stringify(AULAS)}</script>`);
const semHorarios = () => area('estudante', 'horarios', h`
<section class="cabeca-area fundo-azul">${atomo('cabeca-area__atomo')}<div class="container cabeca-area__palco"><div class="cabeca-area__texto"><h1>Meus horários</h1><p class="destaque">${TURMA.curso}, ${TURMA.etapa}</p></div></div></section>
<section class="secao"><div class="container">${vazio('calendar-week', 'Os horários ainda não saíram', 'A secretaria está montando a grade da sua turma. Ela aparece aqui assim que ficar pronta.', botao('Ver o calendário da escola', '~/calendario.html', 'secundario'))}</div></section>`);

// ------------------------------------------------------------------ servidor
const cabecaServidor = (titulo, texto, lado = '') => h`<section class="cabeca-area cabeca-area--noite fundo-noite"><div class="container cabeca-area__palco"><div class="cabeca-area__texto"><h1>${titulo}</h1><p class="destaque">${texto}</p></div>${lado}</div></section>`;
const ICONE_COM = { Comunicado: 'megaphone', Documento: 'file-earmark-text' };
const linhaComunicado = (c, nivel = 'h3') => h`<li class="arquivo${c.novo && ' arquivo--novo'}" data-item data-tipo="${c.tipo}">${icone(ICONE_COM[c.tipo])}<div><${nivel} class="arquivo__nome"><a href="~/servidor/comunicados/${c.id}.html">${c.titulo}</a>${c.novo && ` ${selo('alerta', 'Novo')}`}</${nivel}><p>${c.autor}, ${dataLonga(c.data)}${c.anexos.length > 0 && `, com ${c.anexos.length === 1 ? '1 arquivo' : `${c.anexos.length} arquivos`}`}</p></div>${icone('chevron-right')}</li>`;
const PRAZOS = EVENTOS.filter((e) => e.tipo === 'notas' && e.de >= HOJE);
const luzPrazo = (n) => (n <= 3 ? 'vermelho' : n <= 14 ? 'amarelo' : 'verde');
const painelServidor = () => { const [primeiro] = PRAZOS; const n = faltam(primeiro.de); return area('servidor', 'painel', h`
${cabecaServidor('Bom dia, Rogério', 'Quarta-feira, 10 de março de 2027', sinaleira({ classe: 'sinaleira--agora', href: '~/servidor/calendario.html', estado: luzPrazo(n), numero: String(n).padStart(2, ' '), frase: `<span class="visually-hidden">Faltam ${n} </span>${n === 1 ? 'dia' : 'dias'} para o ${primeiro.titulo.replace('Prazo do ', '')}`, nota: `${primeiro.detalhe} Até ${dataLonga(primeiro.de)}, ${primeiro.hora.replace('até as', 'às')}.` }))}
<section class="secao secao--curta"><div class="container duas-colunas">
  <section aria-labelledby="ultimos"><div class="cabeca-secao"><h2 id="ultimos">Comunicados</h2>${botao('Ver todos', '~/servidor/comunicados/index.html', 'secundario botao--pequeno')}</div><ul class="arquivos lista-limpa">${COMUNICADOS.slice(0, 3).map((c) => linhaComunicado(c))}</ul></section>
  <section aria-labelledby="prazos"><div class="cabeca-secao"><h2 id="prazos">Prazos da equipe</h2></div>
    <ol class="prazos lista-limpa">${PRAZOS.map((e) => { const d = faltam(e.de); return h`<li><span class="situacao" data-estado="${luzPrazo(d)}">Em ${emDias(d)}</span><strong>${e.titulo}</strong><span class="apoio">${quando(e)}</span></li>`; })}</ol></section>
</div></section>
<section class="secao secao--curta fundo-nevoa" aria-labelledby="proximos"><div class="container"><div class="cabeca-secao"><h2 id="proximos">Próximos eventos</h2>${botao('Abrir o calendário', '~/servidor/calendario.html', 'secundario botao--pequeno')}</div>
  <ol class="proximas lista-limpa">${EVENTOS.filter((e) => e.tipo !== 'notas' && e.de >= HOJE).slice(0, 6).map((e) => linhaEvento(e, seloVisivel(e.privado)))}</ol></div></section>`); };
const calendarioServidor = () => area('servidor', 'calendario', h`${cabecaServidor('Calendário da equipe', 'Datas públicas e internas no mesmo lugar. As internas têm cadeado e não aparecem no site.')}
<section class="secao secao--curta" aria-label="Datas"><div class="container">${filtrosCalendario(EVENTOS, true)}<div class="calendario" data-calendario="completo" data-mes="2027-05">${dadosCalendario(EVENTOS)}</div></div></section>`);
const comunicados = () => area('servidor', 'comunicados', h`${cabecaServidor('Comunicados', 'Avisos da direção e documentos de uso interno.')}
<section class="secao secao--curta" aria-label="Lista de comunicados"><div class="container" data-lista data-nomes="item|itens">
  <div class="ferramentas">${campo('Procurar', { nome: 'busca', tipo: 'search', obrigatorio: null, extra: 'data-busca placeholder="Ex.: plano de ensino"', classe: 'campo--busca' })}<div>${filtros('tipo', 'Tipo', [['', 'Todos'], ['Comunicado', 'Comunicados', 'megaphone'], ['Documento', 'Documentos', 'file-earmark-text']])}</div></div>
  <p class="contagem" role="status" data-contagem></p><ul class="arquivos lista-limpa">${COMUNICADOS.map((c) => linhaComunicado(c, 'h2'))}</ul>
  ${vazio('inbox', 'Nada com esse nome', 'Tente outra palavra ou veja todos os itens.', '<button class="botao botao--secundario botao--pequeno" type="button" data-limpa>Limpar a busca</button>', 'data-vazio hidden')}</div></section>`);
const ICONE_ARQ = { pdf: 'file-earmark-pdf', docx: 'file-earmark-word', xlsx: 'file-earmark-excel' };
const comunicado = (c) => area('servidor', 'comunicados', h`<section class="secao secao--curta"><div class="container leitura">
  <article>${migalhas([['Comunicados', '~/servidor/comunicados/index.html'], [c.tipo]], ['Painel', '~/servidor/painel.html'])}<h1>${c.titulo}</h1><p class="leitura__quem">${selo('privado', 'Só para a equipe', 'lock-fill')}<span>${c.autor}, ${dataLonga(c.data)}</span></p>
    <div class="leitura__texto">${c.texto.map((p) => `<p>${p}</p>`)}</div>
    ${c.anexos.length > 0 && h`<h2>${c.anexos.length === 1 ? 'Arquivo' : 'Arquivos'}</h2><ul class="arquivos lista-limpa">${c.anexos.map(([n, t, tam]) => h`<li class="arquivo">${icone(ICONE_ARQ[t])}<div><h3 class="arquivo__nome"><a href="#" data-baixar>${n}</a></h3><p>${t.toUpperCase()}, ${tam}</p></div>${icone('download')}</li>`)}</ul>`}</article>
  <aside aria-labelledby="outros"><h2 id="outros">Outros</h2><ul class="leitura__outros lista-limpa">${COMUNICADOS.filter((x) => x.id !== c.id).slice(0, 4).map((x) => `<li><a href="~/servidor/comunicados/${x.id}.html">${x.titulo}</a><span>${dataLonga(x.data)}</span></li>`)}</ul></aside></div></section>`);

// ------------------------------------------------------------------ erros
const erro = ({ numero, titulo, texto, acoes }) => h`<section class="erro-pagina fundo-azul">${atomo('erro-pagina__atomo')}<div class="container erro-pagina__palco">${sinaleira({ classe: 'sinaleira--poste', estado: 'vermelho', numero, frase: titulo, nota: texto }).replace('<strong class="sinaleira__frase" data-frase>', '<h1 class="sinaleira__frase">').replace('</strong><span class="sinaleira__nota"', '</h1><span class="sinaleira__nota"')}<div class="erro-pagina__acoes">${acoes}</div></div><div class="bancada bancada--direita erro-pagina__bancada"></div></section>`;
const naoAchou = () => erro({ numero: '404', titulo: 'Esta página não existe', texto: 'O endereço pode ter mudado ou estar escrito errado.',
  acoes: h`<h2>Talvez você procure</h2><ul class="erro-pagina__links lista-limpa">${[['Cursos', '~/cursos/index.html', 'mortarboard'], ['Como entrar no CIMOL', '~/index.html#como-entrar', 'signpost-split'], ['Notícias', '~/noticias/index.html', 'newspaper'], ['Calendário 2027', '~/calendario.html', 'calendar3'], ['Contato', '~/contato.html', 'envelope']].map(([t, u, ic]) => `<li><a href="${u}">${icone(ic)}${t}${icone('chevron-right')}</a></li>`)}</ul>` });
const negado = () => area('estudante', '', erro({ numero: '403', titulo: 'Sua conta não abre esta página', texto: 'Ela é só para docentes e funcionários.',
  acoes: h`<h2>O que dá para fazer</h2><ul class="erro-pagina__links lista-limpa"><li><a href="~/estudante/horarios.html">${icone('clock')}Voltar aos meus horários${icone('chevron-right')}</a></li><li><a href="~/sair.html">${icone('box-arrow-right')}Entrar com outra conta${icone('chevron-right')}</a></li><li><a href="~/contato.html">${icone('envelope')}Falar com a secretaria${icone('chevron-right')}</a></li></ul>` }));

const tela = (arquivo, grupo, nome, titulo, corpo, mais = {}) => ({ arquivo, grupo, nome, titulo: `${titulo} | CIMOL`, layout: 'simples', corpo, css: ['restrito'], js: ['restrito'], hoje: HOJE, ...mais });
const ENTRADA = { classe: 'tela-acesso', icones: ['eye-slash'], hoje: '' };
export const TELAS = [
  tela('login.html', 'Entrada', 'Entrar', 'Entrar', login(), ENTRADA),
  tela('recuperar-senha.html', 'Entrada', 'Recuperar a senha', 'Recuperar a senha', recuperar(), ENTRADA),
  tela('redefinir-senha/token.html', 'Entrada', 'Criar outra senha', 'Criar outra senha', redefinir(), ENTRADA),
  tela('redefinir-senha/expirado.html', 'Entrada', 'Link vencido', 'Link vencido', expirado(), ENTRADA),
  tela('sair.html', 'Entrada', 'Saiu da conta', 'Você saiu', saiu(), ENTRADA),
  ...Object.keys(PERFIS).filter((p) => p !== 'admin').map((p, i) => tela(p === 'estudante' ? 'conta/senha.html' : `conta/senha-${p}.html`, 'Entrada', i === 0 && 'Trocar a senha', 'Trocar a senha', trocarSenha(p), { icones: ['eye-slash', 'check-circle-fill'] })),
  { arquivo: '404.html', grupo: 'Erros', nome: '404, página não existe', titulo: 'Página não encontrada | CIMOL', publica: false, corpo: naoAchou(), css: ['publico', 'restrito'] },
  tela('403.html', 'Erros', '403, acesso negado', 'Acesso negado', negado()),
  tela('estudante/horarios.html', 'Estudante', 'Meus horários', 'Meus horários', horarios()),
  tela('estudante/sem-horarios.html', 'Estudante', 'Turma ainda sem horários', 'Meus horários', semHorarios()),
  tela('servidor/painel.html', 'Servidor', 'Painel', 'Painel', painelServidor()),
  tela('servidor/calendario.html', 'Servidor', 'Calendário da equipe', 'Calendário da equipe', calendarioServidor(), { icones: ICONES_CAL, js: ['restrito', 'calendario'] }),
  tela('servidor/comunicados/index.html', 'Servidor', 'Comunicados', 'Comunicados', comunicados()),
  ...COMUNICADOS.map((c) => tela(`servidor/comunicados/${c.id}.html`, 'Servidor', c.id < 3 && c.titulo, c.titulo, comunicado(c), { icones: ['check-circle-fill'] })),
];
