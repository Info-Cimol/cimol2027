// Telas públicas.
import { readFileSync } from 'node:fs';
import { ESCOLA, MODALIDADES, CURSOS, OFERTAS, CATEGORIAS, NOTICIAS, TIPOS, EVENTOS, FEITO, HISTORIA, ESPACOS, DIRECAO, DOCUMENTOS } from '../dados.mjs';
import { h, icone, dataLonga, periodo, quadroData, quadroNoticia, dataNoticia, foto, botao, seloCategoria, aviso, vazio, migalhas, campo, filtros, atomo, sinaleira, linkCurso, exemplo, cartaoNoticia, cartaz, galeria, dadosCalendario, ICONES_CAL } from '../pecas.mjs';


const PUBLICOS = EVENTOS.filter((e) => !e.privado);

const inicio = () => h`
  <section class="abertura fundo-azul" aria-labelledby="lema">
    ${atomo('abertura__atomo')}
    <div class="container abertura__palco">
      <div class="abertura__texto">
        <!-- o lema em três linhas desencontradas, com "opção." em dourado, é a assinatura oficial usada no site antigo -->
        <h1 class="lema" id="lema"><span>Tecnicamente,</span> <span>sua melhor</span> <span>opção.</span></h1>
        <p class="destaque">Escola técnica estadual em Taquara desde 1960, com 8&nbsp;cursos gratuitos.</p>
        <div class="acoes">${botao('Conhecer os cursos', '#cursos', 'destaque')}${botao('Como se inscrever', '#como-entrar', 'secundario')}</div>
      </div>
      ${sinaleira({ classe: 'sinaleira--pendurada', href: '#como-entrar', dados: 'data-inscricao', frase: 'Inscrições abertas até 6&nbsp;de janeiro', nota: '2ª&nbsp;chamada da rede estadual, no Portal de Matrículas' })}
      <div class="abertura__pessoa">${foto('pessoas/abertura', 'Estudante de camisa amarela, com caderno na mão e mochila, sorrindo', { sizes: '(min-width: 992px) 36vw, 80vw', prioridade: true })}</div>
    </div>
    <div class="bancada bancada--direita abertura__bancada"></div>
  </section>

  <section class="cursos fundo-ouro" id="cursos" aria-labelledby="cursos-titulo">
    <div class="container cursos__palco">
      <div class="cursos__cabeca"><h2 id="cursos-titulo">Escolha o que você quer fazer</h2><p class="destaque">São 8&nbsp;cursos técnicos gratuitos, com oficinas e laboratórios próprios.</p></div>
      <fieldset class="quadros"><legend class="visually-hidden">Curso técnico</legend>
        ${CURSOS.map((c, i) => h`<label class="quadros__item"><input type="radio" name="curso" value="${c.slug}"${i === 6 && ' checked'}><span class="quadros__face">${icone(c.icone)}<span>${c.nome}</span></span></label>`)}
      </fieldset>
      <div class="cursos__paineis fundo-azul" aria-live="polite">
        ${CURSOS.map((c) => h`<article class="painel-curso">
          <div class="painel-curso__texto"><h3>${c.nome}</h3><p>${c.resumo}</p>
            <div class="acoes" data-exemplo>${botao(`${icone('integrado')}Integrado`, `~/cursos/tecnico-em-${c.slug}-integrado.html`, 'secundario', `aria-label="${c.nome}, integrado ao Ensino Médio"`)}${c.concomitante && botao(`${icone('concomitante')}Concomitante`, `~/cursos/tecnico-em-${c.slug}-concomitante.html`, 'destaque', `aria-label="${c.nome}, concomitante ao Ensino Médio"`)}</div></div>
          <div class="painel-curso__pessoa">${foto(`pessoas/${c.slug}`, c.altPessoa, { sizes: '(min-width: 992px) 38vw, 80vw' })}</div>
        </article>`)}
      </div>
    </div>
  </section>

  <section class="entrar" id="como-entrar" aria-labelledby="entrar-titulo">
    <div class="container entrar__palco">
      <div class="entrar__pessoa">${atomo('entrar__atomo')}${foto('pessoas/como-entrar', 'Estudante de jaqueta jeans sentado num banco amarelo, com um guarda-chuva fechado', { sizes: '(min-width: 992px) 34vw, 70vw' })}</div>
      <div class="entrar__conteudo">
        <h2 id="entrar-titulo">Como entrar no CIMOL</h2>
        <p class="destaque apoio">A inscrição é feita pela Secretaria da Educação do RS, no Portal de Matrículas. Depois, a matrícula é na escola.</p>
        <div class="modos">
          ${Object.entries(MODALIDADES).map(([m, d]) => h`<a class="modo modo--${m}" href="~/cursos/${m}.html"><span class="modo__desenho" aria-hidden="true"><span>Ensino Médio</span><span>Técnico</span></span><strong>${d.completo}</strong><span>${d.quem}</span></a>`)}
        </div>
        <ol class="passos">
          <li class="passo" data-de="2026-12-13" data-ate="2027-01-06"><span class="passo__oque">Inscrição da 2ª&nbsp;chamada</span><span class="passo__quando">até 6&nbsp;de janeiro, no Portal de Matrículas</span></li>
          <li class="passo" data-de="2027-01-18" data-ate="2027-01-22"><span class="passo__oque">Matrícula</span><span class="passo__quando">de 18 a 22&nbsp;de janeiro, na escola designada</span></li>
          <li class="passo" data-de="2027-02-15" data-ate="2027-02-15"><span class="passo__oque">Começo das aulas</span><span class="passo__quando">15&nbsp;de fevereiro</span></li>
        </ol>
        <div class="acoes">${botao(`Abrir o Portal de Matrículas${icone('box-arrow-up-right')}`, ESCOLA.portal)}${botao('Ver os documentos', '~/a-escola/documentos.html', 'secundario')}</div>
      </div>
    </div>
    <div class="bancada"></div>
  </section>

  <section class="feito fundo-noite" id="feito-no-cimol" aria-labelledby="feito-titulo">
    <div class="container feito__cabeca">
      <div><h2 id="feito-titulo">Feito no CIMOL</h2><p class="destaque apoio">Projetos de alunos já levaram a escola a feiras na França, na Rússia, nos Estados Unidos e no Chile.</p></div>
      <div class="feito__painel"><span class="feito__ano" data-ano aria-hidden="true"></span>
        <div class="acoes"><button type="button" class="botao botao--secundario botao--icone" data-trilha="-1" aria-controls="feito-trilha" aria-label="Projeto anterior">${icone('chevron-left')}</button><button type="button" class="botao botao--secundario botao--icone" data-trilha="1" aria-controls="feito-trilha" aria-label="Próximo projeto">${icone('chevron-right')}</button></div></div>
    </div>
    <div class="feito__trilha" id="feito-trilha" tabindex="0" role="region" aria-label="Linha do tempo dos projetos premiados">
      <ol class="feito__lista">
        ${FEITO.map((f) => h`<li class="marco${f.foto && ' marco--foto'}" data-ano-valor="${f.ano}">${f.foto && foto(f.foto, f.alt, { sizes: '320px' })}<div><p class="marco__ano">${f.periodo}</p><h3>${f.titulo}</h3><ul>${f.itens.map((t) => `<li>${t}</li>`)}</ul></div></li>`)}
      </ol>
    </div>
  </section>

  <section class="novidades" id="noticias" aria-labelledby="noticias-titulo">
    <div class="container">
      <div class="cabeca-secao"><h2 id="noticias-titulo">Notícias</h2>${botao('Ver todas', '~/noticias/index.html', 'secundario')}</div>
      <div class="novidades__grade">
        ${cartaoNoticia(NOTICIAS[2], { classe: 'noticia--principal', sizes: '(min-width: 992px) 58vw, 100vw' })}
        <ul class="novidades__lista lista-limpa">
          ${[NOTICIAS[0], NOTICIAS[1], NOTICIAS[3], NOTICIAS[4]].map((n) => h`<li class="chamada">${quadroNoticia(n)}<div><h3><a href="~/noticias/${n.slug}.html">${n.titulo}</a></h3><p>${CATEGORIAS[n.categoria].nome}, ${n.data.slice(0, 4)}</p></div></li>`)}
        </ul>
      </div>
    </div>
  </section>

  <section class="agenda fundo-nevoa" id="calendario" aria-labelledby="agenda-titulo">
    <div class="container agenda__palco">
      <div class="agenda__lado"><h2 id="agenda-titulo">Calendário 2027</h2><p class="destaque apoio">Datas públicas da escola e da rede estadual.</p>${botao('Abrir o calendário', '~/calendario.html')}</div>
      <div class="calendario calendario--compacto" data-calendario="compacto">${dadosCalendario(PUBLICOS)}
        <ol class="calendario__lista lista-limpa">${PUBLICOS.filter((e) => ['inscricoes', 'aulas'].includes(e.tipo)).map((e) => h`<li class="evento">${quadroData(e.ate)}<div><h3>${e.titulo}</h3><p>${periodo(e)}. ${e.detalhe}</p></div></li>`)}</ol>
      </div>
    </div>
  </section>

  <section class="museu" aria-labelledby="museu-titulo">
    ${foto('escola/museu', 'O protótipo da sinaleira aceso no museu, com os números 18 e 46 nos contadores', { sizes: '100vw', classe: 'museu__foto' })}
    <div class="container museu__palco">
      <div class="museu__texto fundo-azul"><h2 id="museu-titulo">A sinaleira com contador nasceu aqui</h2><p>No começo dos anos 1970, o mestre Bauer e seus alunos montaram na escola o protótipo da primeira sinaleira com contador digital do Brasil. Ele está no Museu Mestre Bauer, ao lado de máquinas de escrever e de calcular.</p>${botao('Conhecer o museu', '~/a-escola/historia.html#museu', 'destaque')}</div>
    </div>
  </section>`;


// ------------------------------------------------------------------ peças das páginas internas
// abertura das internas: azul (padrão) ou dourada, com a pessoa recortada atrás das barras
const capa = ({ trilha, titulo, texto = '', extra = '', pessoa = '', alt = '', fundo = 'azul', classe = '', nome = '' }) => h`
  <section class="capa fundo-${fundo}${pessoa && ' capa--pessoa'}${classe && ` ${classe}`}">
    ${atomo('capa__atomo')}
    <div class="container capa__palco">
      <div class="capa__texto">${migalhas(trilha)}<h1>${titulo}</h1>${texto && `<p class="destaque">${texto}</p>`}${extra}</div>
      ${pessoa && h`<div class="capa__pessoa">${foto(`pessoas/${pessoa}`, alt, { sizes: '(min-width: 992px) 34vw, 70vw', prioridade: true, extra: nome && `style="view-transition-name: ${nome}"` })}</div>`}
    </div>
    ${pessoa && '<div class="bancada bancada--direita capa__bancada"></div>'}
  </section>`;
// abertura com foto e um bloco azul por cima, como a página "A escola" do site antigo
const capaFoto = ({ trilha, titulo, texto, imagem, alt, etiqueta = '' }) => h`
  <section class="capa-foto">
    ${foto(imagem, alt, { sizes: '100vw', prioridade: true, classe: 'capa-foto__imagem' })}
    <div class="container"><div class="capa-foto__bloco fundo-azul">${etiqueta && `<p class="capa-foto__etiqueta">${etiqueta}</p>`}${migalhas(trilha)}<h1>${titulo}</h1><p class="destaque">${texto}</p></div></div>
  </section>`;
const fatos = (lista, mais = '') => h`<dl class="fatos"${mais}>${lista.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>`;
// faixa de inscrição no fim das páginas de curso
const chamadaInscricao = () => h`
  <section class="faixa-inscricao fundo-noite" aria-label="Inscrições"><div class="container faixa-inscricao__palco">
    ${sinaleira({ dados: 'data-inscricao', frase: 'Inscrições abertas até 6&nbsp;de janeiro', nota: '2ª&nbsp;chamada da rede estadual, no Portal de Matrículas' })}
    ${botao('Ver como se inscrever', '~/index.html#como-entrar', 'destaque')}
  </div></section>`;

// ------------------------------------------------------------------ cursos

const cursos = () => h`${capa({ trilha: [['Cursos']], titulo: 'Cursos técnicos', texto: 'São 8&nbsp;cursos gratuitos. Escolha a modalidade para ver só os que servem para você.', classe: 'capa--baixa',
    extra: `<div data-filtro-cursos data-exemplo>${filtros('modalidade', 'Modalidade', [['', 'Todos os cursos', 'grid-3x3-gap'], ['integrado', 'Integrado', 'integrado'], ['concomitante', 'Concomitante', 'concomitante']])}</div>` })}
  <section aria-label="Lista de cursos"><p class="visually-hidden" role="status" data-conta-cursos></p>
    <ul class="mosaico lista-limpa" data-mosaico>${CURSOS.map((c) => cartaz(c))}</ul>
  </section>
  <section class="secao" aria-labelledby="compara-titulo"><div class="container">
    <div class="cabeca-secao"><h2 id="compara-titulo">Integrado ou concomitante?</h2></div>
    <div class="compara">${Object.entries(MODALIDADES).map(([m, d]) => h`<article class="compara__lado compara__lado--${m}"><h3>${d.completo}</h3><p>${d.quem} ${d.resumo}</p>${fatos(d.fatos, ' data-exemplo')}${botao(`Conhecer o ${d.nome.toLowerCase()}`, `~/cursos/${m}.html`, m === 'integrado' ? 'destaque' : 'noite')}</article>`)}</div>
  </div></section>${chamadaInscricao()}`;

const DIA_DE_AULA = {
  integrado: [['7h30', '11h55', 'azul', 'Ensino Médio e técnico, misturados no mesmo horário', 'No CIMOL']],
  concomitante: [['7h30', '11h55', 'claro', 'Ensino Médio', 'Na escola em que você já estuda'], ['19h', '22h30', 'ouro', 'Curso técnico', 'No CIMOL']],
};
const hora = (s) => { const [x, m = 0] = s.split('h').map(Number); return x + (m || 0) / 60; };
const modalidade = (m) => {
  const d = MODALIDADES[m]; const outra = m === 'integrado' ? 'concomitante' : 'integrado'; const lista = CURSOS.filter((c) => m === 'integrado' || c.concomitante);
  return h`${capa({ trilha: [['Cursos', '~/cursos/index.html'], [d.nome]], titulo: d.completo, texto: `${d.quem} ${d.resumo}`, fundo: m === 'integrado' ? 'azul' : 'ouro', pessoa: d.pessoa, alt: d.alt, extra: `${fatos(d.fatos, ' data-exemplo')}<div class="acoes">${botao('Como se inscrever', '~/index.html#como-entrar', m === 'integrado' ? 'destaque' : 'noite')}${botao(`Ver o ${outra}`, `~/cursos/${outra}.html`, 'secundario')}</div>` })}
  <section class="secao" aria-labelledby="dia-titulo"><div class="container dia-de-aula">
    <div><h2 id="dia-titulo">Um dia de aula</h2><ul class="marcas">${d.porque.map((t) => `<li>${t}</li>`)}</ul></div>
    <div class="linha-do-dia" data-exemplo role="img" aria-label="${DIA_DE_AULA[m].map((b) => `Das ${b[0]} às ${b[1]}: ${b[3]}. ${b[4]}.`).join(' ')}">
      ${DIA_DE_AULA[m].map(([de, ate, cor, oque, onde]) => `<div class="linha-do-dia__bloco linha-do-dia__bloco--${cor}" style="--de: ${hora(de) - 7}; --dura: ${hora(ate) - hora(de)}"><strong>${oque}</strong><span>${onde}, das ${de} às ${ate}</span></div>`)}
      <div class="linha-do-dia__horas" aria-hidden="true">${[7, 10, 13, 16, 19, 22].map((x) => `<span style="--de: ${x - 7}">${x}h</span>`)}</div>
    </div>
  </div></section>
  <section class="fundo-nevoa secao" aria-labelledby="lista-titulo"><div class="container"><div class="cabeca-secao"><h2 id="lista-titulo">${lista.length} cursos no ${d.nome.toLowerCase()}</h2></div></div>
    <ul class="mosaico mosaico--baixo lista-limpa" data-exemplo>${lista.map((c) => cartaz(c, m))}</ul></section>${chamadaInscricao()}`;
};

const curso = (o) => {
  const integrado = o.modalidade === 'integrado'; const d = MODALIDADES[o.modalidade]; const total = o.etapas.flatMap((e) => e.tecnicas).reduce((s, x) => s + x.ch, 0);
  const outra = OFERTAS.find((x) => x.slug === o.slug && x.modalidade !== o.modalidade);
  return h`${capa({ trilha: [['Cursos', '~/cursos/index.html'], [d.nome, `~/cursos/${o.modalidade}.html`], [o.nome]], titulo: `Técnico em ${o.nome}`, texto: o.resumo, fundo: integrado ? 'azul' : 'ouro', pessoa: o.slug, alt: o.altPessoa, nome: `pessoa-${o.slug}`,
    extra: `${fatos([['Modalidade', d.completo], ['Turno', d.fatos[0][1]], ['Duração', d.fatos[1][1]], ['Carga técnica', `${total.toLocaleString('pt-BR')} horas`]], ' data-exemplo')}<div class="acoes">${botao('Como se inscrever', '~/index.html#como-entrar', integrado ? 'destaque' : 'noite')}${botao('Ver as disciplinas', '#grade', 'secundario')}</div>` })}
  <section class="secao" aria-labelledby="faz-titulo"><div class="container faz">
    <div class="faz__texto"><h2 id="faz-titulo">O que você vai fazer</h2><ul class="marcas marcas--grande">${o.faz.map((t) => `<li>${t}</li>`)}</ul><p class="apoio">${o.texto}</p></div>
    <figure class="foto-etiqueta">${foto(o.sala, o.altSala, { sizes: '(min-width: 992px) 50vw, 100vw' })}<figcaption>${ESPACOS.find((e) => e.foto === o.sala)?.nome || 'No CIMOL'}</figcaption></figure>
  </div></section>
  <section class="fundo-nevoa secao" id="grade" aria-labelledby="grade-titulo"><div class="container" data-exemplo>
    <div class="cabeca-secao"><h2 id="grade-titulo">O que você vai estudar</h2></div>
    <div class="abas" role="tablist" aria-label="Etapas do curso">${o.etapas.map((e, i) => `<button class="abas__aba" type="button" role="tab" id="aba-${i + 1}" aria-controls="etapa-${i + 1}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${e.nome}</button>`)}</div>
    ${o.etapas.map((e, i) => { const tec = e.tecnicas.reduce((s, x) => s + x.ch, 0); const com = (e.comum || []).reduce((s, x) => s + x[1], 0); return h`<div class="etapa" role="tabpanel" id="etapa-${i + 1}" aria-labelledby="aba-${i + 1}" tabindex="0">
      <div class="carga"><div class="carga__barra" aria-hidden="true"><span class="carga__tecnica" style="flex: ${tec}"></span>${com > 0 && `<span class="carga__comum" style="flex: ${com}"></span>`}</div><p><span class="carga__chave carga__chave--tecnica">${tec} horas do curso técnico</span>${com > 0 && `<span class="carga__chave carga__chave--comum">${com} horas do Ensino Médio</span>`}</p></div>
      <table class="tabela tabela--blocos disciplinas"><caption class="visually-hidden">Disciplinas técnicas do ${e.nome}</caption><thead><tr><th scope="col">Disciplina</th><th scope="col">O que se aprende</th><th scope="col">Código</th><th scope="col" class="tabela__numero">Carga horária</th></tr></thead>
        <tbody>${e.tecnicas.map((x) => `<tr><th scope="row">${x.nome}</th><td>${x.ementa}</td><td data-rotulo="Código">${x.codigo}</td><td class="tabela__numero" data-rotulo="Carga horária">${x.ch} h</td></tr>`)}</tbody></table>
      ${e.comum && h`<details class="sanfona"><summary>Matérias do Ensino Médio</summary><ul class="sanfona__corpo comuns lista-limpa">${e.comum.map(([n, ch]) => `<li><span>${n}</span><span>${ch} h</span></li>`)}</ul></details>`}</div>`; })}
  </div></section>
  <section class="secao" aria-labelledby="outros-titulo"><div class="container">
    ${outra && h`<a class="troca-modo troca-modo--${outra.modalidade}" href="~/${outra.pagina}" data-exemplo>${icone(outra.modalidade)}<span><strong>${o.nome} também é ${outra.modalidade === 'integrado' ? 'integrado ao Ensino Médio' : 'concomitante, à noite'}</strong><span>${MODALIDADES[outra.modalidade].quem}</span></span>${icone('arrow-right')}</a>`}
    <h2 id="outros-titulo" class="outros-titulo">Outros cursos</h2>
    <ul class="quadros quadros--links lista-limpa">${CURSOS.filter((c) => c.slug !== o.slug).map((c) => `<li><a class="quadros__face" href="${linkCurso(c)}">${icone(c.icone)}<span>${c.nome}</span></a></li>`)}<li><a class="quadros__face quadros__face--todos" href="~/cursos/index.html">${icone('grid-3x3-gap')}<span>Ver todos</span></a></li></ul>
  </div></section>${chamadaInscricao()}`;
};

// ------------------------------------------------------------------ a escola
const escola = () => h`${capaFoto({ trilha: [['A escola']], titulo: 'A escola', etiqueta: 'Taquara, desde 1960', imagem: 'escola/fachada', alt: 'Fachada azul e branca do CIMOL, com o letreiro da Escola Técnica Estadual Monteiro Lobato', texto: 'O CIMOL é a escola técnica estadual de Taquara. Os cursos são gratuitos, com laboratórios e oficinas para cada área.' })}
  <section class="secao" aria-label="Páginas da escola"><div class="container portas">
    ${[['História', 'historia', 'escola/museu', 'Do primeiro decreto, em 1960, à sinaleira com contador.', 'porta--larga'], ['Infraestrutura', 'infraestrutura', 'escola/laboratorio-eletronica', 'Laboratórios, oficinas e o museu em fotos.', ''], ['Equipe', 'equipe', 'pessoas/equipe', 'Direção, coordenação dos cursos e secretaria.', 'porta--pessoa'], ['Documentos', 'documentos', 'escola/sala-de-aula', 'Matrícula, calendário, regimento e estágio.', 'porta--larga']].map(([t, u, f, d, c]) => h`<a class="porta ${c}" href="~/a-escola/${u}.html">${foto(f, '', { sizes: '(min-width: 992px) 60vw, 100vw' })}<span class="porta__texto"><strong>${t}</strong><span>${d}</span></span></a>`)}
  </div></section>
  <section class="fundo-ouro secao" aria-labelledby="numeros-titulo"><div class="container numeros"><h2 id="numeros-titulo">Uma escola de fazer</h2>
    <p class="destaque">Projetos de alunos já representaram o CIMOL na Mostratec, na Febrace e em feiras de quatro países.</p>
    ${fatos([['Cursos técnicos', '8'], ['Terreno', '5.095&nbsp;m²'], ['Área construída', '2.279&nbsp;m²'], ['Decreto de criação', '11&nbsp;de julho de&nbsp;1960']])}
    ${botao('Ver os projetos premiados', '~/index.html#feito-no-cimol', 'noite')}</div></section>`;

const historia = () => h`${capa({ trilha: [['A escola', '~/a-escola/index.html'], ['História']], titulo: 'História', texto: 'A escola que nasceu Industrial de Taquara, virou CIMOL em 1962 e montou a primeira sinaleira com contador digital do Brasil.', classe: 'capa--baixa' })}
  <section class="tempo secao" aria-label="Linha do tempo"><div class="container tempo__palco">
    <div class="tempo__visor" aria-hidden="true"><div class="feito__ano" data-ano-historia></div></div>
    <ol class="tempo__lista lista-limpa">${HISTORIA.map((x) => h`<li class="tempo__item"${x.id && ` id="${x.id}"`} data-ano-valor="${x.ano}"><p class="tempo__ano">${x.ano}</p><h2>${x.titulo}</h2><p>${x.texto}</p>${x.foto && foto(x.foto, x.alt, { sizes: '(min-width: 992px) 55vw, 100vw' })}</li>`)}</ol>
  </div></section>
  <section class="fundo-azul secao" aria-labelledby="visita-titulo"><div class="container visita">
    <div><h2 id="visita-titulo">Museu Mestre Bauer</h2><p class="destaque">Fica dentro da escola e guarda o protótipo da sinaleira, máquinas de escrever e de calcular. Leva o nome do primeiro diretor.</p></div>
    ${botao('Combinar uma visita', '~/contato.html', 'destaque')}
  </div></section>`;

const infraestrutura = () => h`${capa({ trilha: [['A escola', '~/a-escola/index.html'], ['Infraestrutura']], titulo: 'Infraestrutura', texto: 'São 2.279&nbsp;m² construídos, com laboratórios e oficinas usados todos os dias pelos cursos.', classe: 'capa--baixa',
    extra: `<div data-filtro-galeria>${filtros('espaco', 'Tipo de espaço', [['', 'Tudo'], ['laboratorio', 'Laboratórios'], ['oficina', 'Oficinas'], ['predio', 'Prédio e museu']])}</div>` })}
  <section class="galeria-larga" aria-label="Fotos da escola">${galeria(ESPACOS)}</section>${chamadaInscricao()}`;

const equipe = () => h`${capa({ trilha: [['A escola', '~/a-escola/index.html'], ['Equipe']], titulo: 'Equipe', texto: 'Quem dirige a escola, quem coordena cada curso e com quem falar na secretaria.', pessoa: 'equipe', alt: 'Professor de jaleco branco, sorrindo', classe: 'capa--media' })}
  <section class="secao" aria-labelledby="direcao-titulo"><div class="container equipe">
    <h2 id="direcao-titulo">Direção</h2>
    <ul class="equipe__direcao lista-limpa" data-exemplo>${DIRECAO.map(([n, c]) => `<li><strong>${n}</strong><span>${c}</span></li>`)}</ul>
    <h2>Coordenação dos cursos</h2>
    <ul class="equipe__cursos lista-limpa" data-exemplo>${CURSOS.map((c) => `<li>${icone(c.icone)}<span><strong>${c.nome}</strong><span>Nome a definir</span></span></li>`)}</ul>
    <h2>Secretaria</h2>
    <div class="equipe__secretaria"><p class="apoio">Matrícula, histórico, atestado e estágio.</p><ul class="lista-limpa"><li><a class="link" href="tel:${ESCOLA.foneLink}">${ESCOLA.fone}</a></li><li><a class="link" href="tel:${ESCOLA.celularLink}">${ESCOLA.celular}</a></li><li><a class="link" href="mailto:${ESCOLA.email}">${ESCOLA.email}</a></li></ul>${botao('Mandar uma mensagem', '~/contato.html')}</div>
  </div></section>`;

const ICONE_ARQ = { pdf: 'file-earmark-pdf', docx: 'file-earmark-word', xlsx: 'file-earmark-excel' };
const documentos = () => h`${capa({ trilha: [['A escola', '~/a-escola/index.html'], ['Documentos']], titulo: 'Documentos', texto: 'Arquivos para matrícula, estágio e rotina da escola.', classe: 'capa--baixa' })}
  <section class="secao" aria-label="Arquivos para baixar"><div class="container" data-lista data-nomes="documento|documentos" data-exemplo>
    <div class="ferramentas">${campo('Procurar documento', { nome: 'busca', tipo: 'search', obrigatorio: null, extra: 'data-busca placeholder="Ex.: estágio"', classe: 'campo--busca' })}
      <div>${filtros('assunto', 'Assunto', [['', 'Todos'], ...[...new Set(DOCUMENTOS.map((d) => d[0]))].map((a) => [a, a])])}</div></div>
    <p class="contagem" role="status" data-contagem></p>
    <ul class="arquivos lista-limpa">${DOCUMENTOS.map(([a, n, tipo, tam, data]) => h`<li class="arquivo" data-item data-assunto="${a}">${icone(ICONE_ARQ[tipo])}<div><h2 class="arquivo__nome"><a href="#" data-baixar>${n}</a></h2><p>${a}. ${tipo.toUpperCase()}, ${tam}, de ${dataLonga(data)}</p></div>${icone('download')}</li>`)}</ul>
    ${vazio('search', 'Nenhum documento encontrado', 'Tente outra palavra ou veja todos os assuntos.', '<button class="botao botao--secundario botao--pequeno" type="button" data-limpa>Limpar a busca</button>', 'data-vazio hidden')}
  </div></section>`;

// ------------------------------------------------------------------ notícias
const listaNoticias = (cat) => {
  const lista = NOTICIAS.filter((n) => !cat || n.categoria === cat); const [primeira, ...resto] = lista;
  return h`${capa({ trilha: cat ? [['Notícias', '~/noticias/index.html'], [CATEGORIAS[cat].nome]] : [['Notícias']], titulo: cat ? CATEGORIAS[cat].nome : 'Notícias', texto: cat ? '' : 'O que acontece nas salas, nas oficinas e nas feiras.', classe: 'capa--baixa' })}
  <section class="secao" aria-label="Lista de notícias"><div class="container" data-lista data-nomes="notícia|notícias" data-por-pagina="7">
    <div class="ferramentas">${campo('Procurar notícia', { nome: 'busca', tipo: 'search', obrigatorio: null, extra: 'data-busca placeholder="Ex.: Feintec"', classe: 'campo--busca' })}
      <nav aria-label="Categorias"><ul class="filtros lista-limpa"><li class="filtro"><a href="~/noticias/index.html"${!cat && ' aria-current="page"'}>Todas</a></li>${Object.entries(CATEGORIAS).map(([s, c]) => `<li class="filtro"><a href="~/noticias/categoria/${s}.html"${s === cat ? ' aria-current="page"' : ''}>${c.nome}</a></li>`)}</ul></nav></div>
    <p class="contagem" role="status" data-contagem></p>
    <div class="noticias">${[primeira, ...resto].map((n, i) => h`<div class="noticias__item${i === 0 && ' noticias__item--primeira'}" data-item>${cartaoNoticia(n, { nivel: 'h2', classe: i === 0 ? 'noticia--principal' : '', sizes: i ? '(min-width: 992px) 30vw, (min-width: 576px) 50vw, 100vw' : '(min-width: 992px) 60vw, 100vw' })}</div>`)}</div>
    ${vazio('newspaper', 'Nenhuma notícia encontrada', 'Tente outra palavra ou veja todas as categorias.', '<button class="botao botao--secundario botao--pequeno" type="button" data-limpa>Limpar a busca</button>', 'data-vazio hidden')}
    <nav class="paginas" aria-label="Páginas" data-paginas hidden></nav>
  </div></section>`;
};
const noticia = (n) => {
  const mais = [...NOTICIAS.filter((x) => x.slug !== n.slug && x.categoria === n.categoria), ...NOTICIAS.filter((x) => x.slug !== n.slug && x.categoria !== n.categoria)].slice(0, 3);
  return h`<article class="materia"${exemplo(n.exemplo)}>
    <header class="materia__cabeca fundo-azul"><div class="container">${migalhas([['Notícias', '~/noticias/index.html'], [CATEGORIAS[n.categoria].nome, `~/noticias/categoria/${n.categoria}.html`], [n.titulo]])}
      <h1>${n.titulo}</h1><p class="destaque">${n.resumo}</p><p class="materia__data">${seloCategoria(n.categoria)}<time datetime="${n.semDia ? n.data.slice(0, 7) : n.data}">${n.semDia ? dataNoticia(n)[0].toUpperCase() + dataNoticia(n).slice(1) : dataLonga(n.data)}</time></p></div></header>
    <div class="container materia__palco">
      <div class="materia__capa">${foto(n.foto, n.alt, { sizes: '(min-width: 1200px) 1140px, 100vw', prioridade: true })}</div>
      <div class="materia__texto">${n.corpo.map((p) => (Array.isArray(p) ? h`<h2>${p[0]}</h2><ul class="marcas">${p[1].map((x) => `<li>${x}</li>`)}</ul>` : `<p>${p}</p>`))}
        ${n.fonte && `<p class="materia__fonte">Fonte: <a class="link" href="${n.fonte[1]}">${n.fonte[0]}</a></p>`}
        <div class="acoes materia__compartilha"><a class="botao botao--secundario botao--pequeno" href="https://wa.me/?text=${encodeURIComponent(n.titulo)}" data-whatsapp>${icone('whatsapp')}Mandar no WhatsApp</a><button class="botao botao--secundario botao--pequeno" type="button" data-copia-link>${icone('link-45deg')}Copiar o link</button></div></div>
      ${n.galeria && h`<section class="materia__galeria" aria-labelledby="galeria-titulo"><h2 id="galeria-titulo">Fotos</h2>${galeria(n.galeria.map(([f, alt]) => ({ foto: f, alt })), 'galeria--miuda')}</section>`}
    </div></article>
  <section class="fundo-nevoa secao" aria-labelledby="mais-titulo"><div class="container"><div class="cabeca-secao"><h2 id="mais-titulo">Outras notícias</h2>${botao('Ver todas', '~/noticias/index.html', 'secundario')}</div><div class="noticias noticias--tres">${mais.map((x) => cartaoNoticia(x))}</div></div></section>`;
};

// ------------------------------------------------------------------ calendário e contato
const VISTAS = filtros('vista', 'Ver por', [['mes', 'Mês', 'calendar3'], ['lista', 'Lista', 'list-ul']], 'mes');
export const filtrosCalendario = (eventos, equipe = false) => h`<div class="ferramentas" data-filtros-calendario>${campo('Tipo de evento', { nome: 'tipo', obrigatorio: null, opcoes: [['', 'Todos os tipos'], ...Object.entries(TIPOS).filter(([k]) => eventos.some((e) => e.tipo === k)).map(([k, t]) => [k, t.nome])] })}${equipe && filtros('visibilidade', 'Quem vê', [['', 'Tudo'], ['publico', 'Público', 'globe2'], ['privado', 'Só para a equipe', 'lock-fill']])}${VISTAS}</div>`;
const calendario = () => h`${capa({ trilha: [['Calendário']], titulo: 'Calendário 2027', texto: 'Inscrições, aulas, feriados, boletins e feiras abertas à comunidade.', classe: 'capa--baixa' })}
  <section class="secao" aria-label="Datas"><div class="container">${filtrosCalendario(PUBLICOS)}
    <div class="calendario" data-calendario="completo">${dadosCalendario(PUBLICOS)}<ol class="calendario__lista lista-limpa">${PUBLICOS.map((e) => h`<li class="evento">${quadroData(e.de)}<div><h2 class="h3">${e.titulo}</h2><p>${periodo(e)}. ${e.detalhe}</p></div></li>`)}</ol></div>
  </div></section>`;

const MAPA = readFileSync(new URL('./mapa.svg', import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->\s*/, '');
const contato = () => h`${capa({ trilha: [['Contato']], titulo: 'Ficou com alguma dúvida?', texto: 'Escreva para a escola. A resposta chega no seu e-mail.', pessoa: 'contato', alt: 'Estudante de fones de ouvido e mochila, com um caderno na mão', classe: 'capa--media', extra: `<ul class="canais lista-limpa"><li><a href="tel:${ESCOLA.foneLink}">${icone('telephone')}${ESCOLA.fone}</a></li><li><a href="tel:${ESCOLA.celularLink}">${icone('phone')}${ESCOLA.celular}</a></li><li><a href="mailto:${ESCOLA.email}">${icone('envelope')}${ESCOLA.email}</a></li></ul>` })}
  <section class="secao" aria-labelledby="form-titulo"><div class="container contato">
    <div><h2 id="form-titulo">Mandar uma mensagem</h2>
    <form class="formulario" data-valida data-sucesso="enviada"><p class="aviso aviso--erro" data-resumo-erros hidden>${icone('exclamation-circle-fill')}<span>Faltou alguma coisa. Confira os campos marcados.</span></p>
      ${campo('Nome', { nome: 'nome', extra: 'autocomplete="name"', erro: 'Escreva o seu nome.' })}
      ${campo('E-mail', { nome: 'email', tipo: 'email', extra: 'autocomplete="email" inputmode="email"', erro: 'Escreva um e-mail válido, como nome@exemplo.com.' })}
      ${campo('Telefone', { nome: 'telefone', tipo: 'tel', obrigatorio: false, extra: 'autocomplete="tel"' })}
      ${campo('Setor', { nome: 'setor', opcoes: [['', 'Escolha o setor'], 'Secretaria', 'Cursos e inscrições', 'Estágio', 'Direção', 'Museu Mestre Bauer'], erro: 'Escolha para quem é a mensagem.' })}
      ${campo('Mensagem', { nome: 'mensagem', area: true, classe: 'formulario__largo', extra: 'minlength="10"', erro: 'Escreva a sua mensagem, com pelo menos 10 letras.' })}
      <div class="formulario__largo">${botao('Enviar mensagem', '#').replace('<a class', '<button type="submit" class').replace(' href="#"', '').replace('</a>', '</button>')}</div></form>
    <div class="enviada" id="enviada" tabindex="-1" hidden>${aviso('sucesso', '<strong>Mensagem enviada.</strong> A escola responde no e-mail que você informou.')}<a class="link" href="~/contato.html">Mandar outra mensagem</a></div></div>
    <div class="mapa"><h2>Como chegar</h2><div class="mapa__quadro">${MAPA}</div>
      <p><strong>${ESCOLA.rua}</strong><br>${ESCOLA.bairro}</p>
      <div class="acoes">${botao(`Abrir no mapa${icone('box-arrow-up-right')}`, ESCOLA.mapa, 'secundario')}</div><p class="mapa__credito">Mapa: © colaboradores do <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></p></div>
  </div></section>`;


const publica = (arquivo, nome, titulo, descricao, corpo, mais = {}) => ({ arquivo, nome, grupo: 'Públicas', titulo: `${titulo} | CIMOL`, descricao, corpo, ...mais });
export const TELAS = [
  { arquivo: 'index.html', grupo: 'Públicas', nome: 'Início', titulo: 'CIMOL: escola técnica estadual em Taquara, RS', descricao: 'Escola Técnica Estadual Monteiro Lobato, em Taquara: 8 cursos técnicos gratuitos, inscrições para 2027, notícias e calendário.', corpo: inicio(), icones: ICONES_CAL, js: ['publico', 'calendario'] },
  publica('cursos/index.html', 'Cursos', 'Cursos técnicos', 'Os 8 cursos técnicos gratuitos do CIMOL, integrados ou concomitantes ao Ensino Médio.', cursos(), { ativo: 'cursos' }),
  publica('cursos/integrado.html', 'Modalidade integrada', 'Integrado ao Ensino Médio', 'Ensino Médio e curso técnico juntos no CIMOL.', modalidade('integrado'), { ativo: 'cursos' }),
  publica('cursos/concomitante.html', 'Modalidade concomitante', 'Concomitante ao Ensino Médio', 'Curso técnico no CIMOL em um turno e Ensino Médio em outro.', modalidade('concomitante'), { ativo: 'cursos' }),
  ...OFERTAS.map((o) => publica(o.pagina, `${o.nome} (${o.modalidade})`, `Técnico em ${o.nome}, ${o.modalidade}`, `${o.resumo} Curso técnico gratuito do CIMOL, em Taquara.`, curso(o), { ativo: 'cursos', grupo: 'Cursos' })),
  publica('a-escola/index.html', 'A escola', 'A escola', 'O CIMOL é a escola técnica estadual de Taquara desde 1960.', escola(), { ativo: 'escola' }),
  publica('a-escola/historia.html', 'História e museu', 'História', 'A história do CIMOL, de 1960 até hoje, e o Museu Mestre Bauer.', historia(), { ativo: 'escola' }),
  publica('a-escola/infraestrutura.html', 'Infraestrutura', 'Infraestrutura', 'Fotos dos laboratórios, das oficinas e do museu do CIMOL.', infraestrutura(), { ativo: 'escola', icones: ['chevron-left', 'chevron-right', 'x-lg'], js: ['publico', 'galeria'] }),
  publica('a-escola/equipe.html', 'Equipe', 'Equipe', 'Direção, coordenação dos cursos e secretaria do CIMOL.', equipe(), { ativo: 'escola' }),
  publica('a-escola/documentos.html', 'Documentos', 'Documentos', 'Documentos do CIMOL para matrícula, estágio e rotina escolar.', documentos(), { ativo: 'escola', icones: ['check-circle-fill'] }),
  publica('noticias/index.html', 'Notícias', 'Notícias', 'Notícias do CIMOL: feiras, visitas técnicas, palestras e avisos.', listaNoticias(), { ativo: 'noticias', icones: ['chevron-left', 'chevron-right'] }),
  ...Object.entries(CATEGORIAS).map(([s, c]) => publica(`noticias/categoria/${s}.html`, `Categoria ${c.nome}`, `${c.nome}: notícias`, `Notícias do CIMOL sobre ${c.nome.toLowerCase()}.`, listaNoticias(s), { ativo: 'noticias', grupo: 'Notícias', icones: ['chevron-left', 'chevron-right'] })),
  ...NOTICIAS.map((n) => publica(`noticias/${n.slug}.html`, n.titulo, n.titulo, n.resumo, noticia(n), { ativo: 'noticias', grupo: 'Notícias', icones: ['chevron-left', 'chevron-right', 'x-lg', 'check-circle-fill'], js: ['publico', 'galeria'] })),
  publica('calendario.html', 'Calendário', 'Calendário 2027', 'Calendário público do CIMOL: inscrições, aulas, feriados, boletins e feiras.', calendario(), { ativo: 'calendario', icones: ICONES_CAL, js: ['publico', 'calendario'] }),
  publica('contato.html', 'Contato', 'Contato', 'Telefones, e-mail, endereço e formulário de contato do CIMOL.', contato(), { ativo: 'contato' }),
];
