// Guia de estilo (issue 7): a página design-system.html, as três molduras, os estados copiados do CSS e o docs/design/DESIGN_TOKENS.md.
// Nada é digitado duas vezes: os valores saem de tokens.css e os estados saem das regras com :hover, :focus e :active.
// Cor sem explicação ou par de cores abaixo do contraste mínimo derruba a montagem.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { CURSOS, CATEGORIAS, NOTICIAS, TIPOS, EVENTOS, COMUNICADOS, USUARIOS } from '../dados.mjs';
import { SITE, zeraIds, h, icone, quadroData, foto, envia, selo, seloModo, seloCategoria, seloTipo, seloVisivel, aviso, vazio, migalhas, campo, marcar, chave, atomo, sinaleira, cartaoNoticia, cartaz, linhaEvento, galeria, janela, tabela, envio, escolha, dadosCalendario, ICONES_CAL } from '../pecas.mjs';
import { rodapePublico, molduraPublica, molduraRestrita, molduraPainel } from '../molduras.mjs';

zeraIds(); // para o guia sair igual com ou sem as outras telas

const css = (nome) => readFileSync(join(SITE, 'assets/css', `${nome}.css`), 'utf8');
const virgula = (n, casas = 0) => n.toFixed(casas).replace('.', ',');

// ------------------------------------------------------------------ tokens: leitura, medidas e contraste
const FONTE = css('tokens');
const TOKENS = Object.fromEntries([...FONTE.match(/:root \{([\s\S]*?)\n\}/)[1].matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)].map(([, n, v]) => [n, v]));
const valor = (n) => { if (!(n in TOKENS)) throw new Error(`token não existe: --${n}`); const r = TOKENS[n].match(/^var\(--([\w-]+)\)$/); return r ? valor(r[1]) : TOKENS[n]; };
const CORPO_GRANDE = FONTE.match(/min-width: 992px\) \{\s*:root \{ --texto-corpo: ([^;]+);/)[1];
// resolve rem, vw, min() e clamp() numa largura de tela, em px
const px = (v, tela) => {
  const um = (t) => { const [, n, u] = t.trim().match(/^([\d.]+)(rem|px|vw)?$/); return n * ({ rem: 16, vw: tela / 100 }[u] ?? 1); };
  const [, f, args] = v.match(/^(clamp|min)\((.+)\)$/) || [];
  if (!f) return um(v);
  const [a, b, c] = args.split(',').map(um); return f === 'min' ? Math.min(a, b) : Math.min(Math.max(a, b), c);
};
const medida = (n) => { const v = valor(n); const cel = px(v, 375); const pc = px(n === 'texto-corpo' ? CORPO_GRANDE : v, 1440); const e = (x) => virgula(x, x % 1 ? 1 : 0); return [e(cel), e(pc)]; };
const luminancia = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
const contraste = (a, b) => { const [x, y] = [a, b].map((n) => luminancia(valor(n))).sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const CORES = [
  ['Marca', 'O azul carrega a página e o dourado chama para a ação. Use o dourado em poucos lugares, para ele continuar chamando.', {
    azul: 'Capas, botão primário, links e foco', 'azul-escuro': 'Botão primário com o mouse em cima', 'azul-noite': 'Rodapé, menu do painel e tudo que é privado', 'azul-noite-claro': 'Bloco azul-noite com o mouse em cima', 'azul-traco': 'Só o desenho do átomo, no fundo azul',
    dourado: 'Inscrição, data e item ativo do menu', 'dourado-claro': 'Dourado com o mouse em cima e quadros alternados', 'dourado-escuro': 'Quadro ao lado de outro dourado' }],
  ['Neutras', 'O branco é o fundo das páginas. A névoa separa uma faixa da outra sem precisar de linha.', {
    branco: 'Fundo das páginas e letra sobre azul', nevoa: 'Faixa clara e fundo do painel', 'nevoa-escura': 'Divisa grossa e iniciais de usuário', 'borda-campo': 'Borda dos campos', tinta: 'Texto', 'tinta-suave': 'Dica, data e legenda', claro: 'Texto de apoio sobre azul', 'claro-suave': 'Texto de apoio sobre azul-noite' }],
  ['Semânticas', 'Cada uma tem três tons: o cheio para borda e botão, o de texto e o de fundo.', {
    sucesso: 'Deu certo', 'sucesso-texto': 'Texto', 'sucesso-fundo': 'Fundo', alerta: 'Atenção', 'alerta-texto': 'Texto', 'alerta-fundo': 'Fundo', erro: 'Erro e exclusão', 'erro-texto': 'Texto', 'erro-fundo': 'Fundo', info: 'Informação', 'info-texto': 'Texto', 'info-fundo': 'Fundo' }],
  ['Modalidade e visibilidade', 'O integrado é azul e o concomitante é dourado em todas as telas. O que é privado tem listras e cadeado, para a diferença não depender só da cor.', {
    integrado: 'Curso integrado', 'integrado-texto': 'Letra do integrado', concomitante: 'Curso concomitante', 'concomitante-texto': 'Letra do concomitante', publico: 'O que todos veem', 'publico-texto': 'Letra e contorno do público', privado: 'Só para a equipe', 'privado-texto': 'Letra do privado' }],
  ['Sinaleira', 'As luzes só aparecem sobre azul-noite e sempre com uma frase ao lado.', {
    'luz-verde': 'Aberto', 'luz-amarela': 'Está perto', 'luz-vermelha': 'Encerrado ou bloqueado', 'luz-apagada': 'Luz apagada', visor: 'Caixa das luzes e do contador', 'visor-apagado': 'Segmento apagado do contador' }],
  ['Categorias e tipos de evento', 'Notícias e eventos usam estas cinco, mais o azul, o azul-noite e o dourado.', {
    petroleo: 'Visitas técnicas, por exemplo', vinho: 'Palestras', ferrugem: 'Eventos institucionais', grafite: 'Editais e avisos', verde: 'Aulas e matrícula' }],
];
const explicadas = CORES.flatMap(([, , c]) => Object.keys(c));
for (const n of Object.keys(TOKENS)) if (/^#/.test(valor(n)) && !explicadas.includes(n)) throw new Error(`cor sem explicação em design-system.mjs: --${n}`);

// texto, fundo, onde aparece e o mínimo da WCAG AA: 4,5 para texto normal, 3 para título grande, borda e desenho
const PARES = [
  ['tinta', 'branco', 'Texto das páginas'], ['tinta', 'nevoa', 'Texto em faixa clara'], ['tinta-suave', 'branco', 'Dicas, datas e legendas'], ['tinta-suave', 'nevoa', 'Texto de apoio em faixa clara'],
  ['azul', 'branco', 'Links, filtros e selo Público'], ['azul', 'nevoa', 'Paginação'],
  ['branco', 'azul', 'Capas, botão primário e selo Integrado'], ['claro', 'azul', 'Texto de apoio das capas'], ['branco', 'azul-escuro', 'Botão primário com o mouse em cima'],
  ['branco', 'azul-noite', 'Menu do painel, rodapé e selo privado'], ['claro-suave', 'azul-noite', 'Texto de apoio do rodapé'], ['dourado', 'azul-noite', 'Títulos do rodapé e ícones do menu'],
  ['azul-noite', 'dourado', 'Botão de destaque, data e selo Concomitante'], ['azul-noite', 'dourado-claro', 'Quadros alternados'], ['azul-noite', 'dourado-escuro', 'Quadros alternados'],
  ['sucesso-texto', 'sucesso-fundo', 'Aviso de sucesso'], ['alerta-texto', 'alerta-fundo', 'Aviso de atenção'], ['erro-texto', 'erro-fundo', 'Aviso de erro'], ['info-texto', 'info-fundo', 'Aviso de informação'], ['erro-texto', 'branco', 'Mensagem de erro do campo'],
  ['branco', 'erro', 'Botão Excluir'], ...['petroleo', 'vinho', 'ferrugem', 'grafite', 'verde'].map((c) => ['branco', c, 'Selo de categoria']),
  ['dourado', 'azul', 'Última linha do lema: só título grande', 3], ['borda-campo', 'branco', 'Borda dos campos', 3], ['luz-verde', 'azul-noite', 'Luz e contador', 3], ['luz-amarela', 'azul-noite', 'Luz e contador', 3], ['luz-vermelha', 'azul-noite', 'Luz e contador', 3],
].map(([a, b, onde, minimo = 4.5]) => { const c = contraste(a, b); if (c < minimo) throw new Error(`contraste de ${virgula(c, 2)} em --${a} sobre --${b}: o mínimo é ${minimo}`); return { a, b, onde, minimo, c }; });

const NIVEIS = [
  ['Lema', 'texto-lema', 'Palanquin 700, maiúsculas', '1,1', ''], ['H1', 'texto-h1', 'Barlow Condensed 700', '1', 'Integrado ao Ensino Médio'], ['H2', 'texto-h2', 'Barlow Condensed 700', '1', 'Feito no CIMOL'],
  ['H3', 'texto-h3', 'Barlow Condensed 600', '1,12', 'O que você vai aprender'], ['H4', 'texto-h4', 'Barlow Condensed 600', '1,12', 'Documentos da matrícula'], ['H5', 'texto-h5', 'Barlow Condensed 600', '1,2', 'Estágio obrigatório'], ['H6', 'texto-h6', 'Barlow Condensed 600', '1,25', 'Carga horária'],
  ['Destaque', 'texto-destaque', 'Palanquin 400', '1,5', 'Ensino Médio e curso técnico juntos, na mesma escola.'], ['Corpo', 'texto-corpo', 'Palanquin 400', '1,6', 'O estudante faz uma só matrícula e estuda no CIMOL durante os três anos.'],
  ['Pequeno e tabela', 'texto-pequeno', 'Palanquin 400', '1,4', 'Turma INFO-2A-2027, manhã, Laboratório 3'], ['Legenda', 'texto-legenda', 'Palanquin 400', '1,4', 'Atualizado em 10 de março de 2027'],
];
const FAIXAS = [['Até 575 px', 'toda a tela, menos 18 px de cada lado', '4', 'col-3 ocupa uma'], ['576 a 767 px', '540 px', '4', 'col-sm-3 ocupa uma'], ['768 a 991 px', '720 px', '12', 'col-md-*'], ['992 a 1199 px', '960 px', '12', 'col-lg-*'], ['1200 a 1399 px', '1140 px', '12', 'col-xl-*'], ['1400 px ou mais', '1320 px', '12', 'col-xxl-*']];
const IMAGENS = [
  ['Foto de notícia', '1600 × 1067, deitada', 'JPG ou WebP, até 5 MB', '400, 700 e 1400 px de largura'], ['Pessoa do curso', '900 × 1400, em pé, sem fundo', 'PNG ou WebP, até 5 MB', '760 e 1400 px de altura'],
  ['Foto da escola', '1600 × 1067, deitada', 'JPG ou WebP, até 5 MB', '640 e 1200 px de largura'], ['Foto de lado a lado', '2400 × 1500, deitada', 'JPG ou WebP, até 5 MB', '750, 1000, 1600 e 2400 px de largura'], ['Imagem de compartilhar', '1200 × 630', 'JPG', 'Uma só, em compartilhar.jpg'],
];
const ESTADOS_EM_PALAVRAS = [
  ['Botão', 'Cor cheia, ou contorno de 2 px no secundário', 'O fundo muda de tom e aparece uma barra embaixo', 'Anel de 3 px, a 3 px de distância', 'Desce 2 px e perde a barra', 'Opacidade de 45% e cursor de proibido'],
  ['Campo', 'Borda cinza de 2 px', 'Borda azul', 'Borda azul e anel de 3 px', 'Igual ao foco, com o texto digitado', 'Fundo névoa e texto suave'],
  ['Caixa de marcar e liga e desliga', 'Borda cinza', 'Caixa: volta azul-clara; liga e desliga: borda e pino azuis', 'Anel de 3 px', 'Marcada: azul com o sinal; ligada: azul com o pino dourado', 'Apagada, texto suave e cursor de proibido'],
  ['Filtro e aba', 'Contorno azul; aba em névoa', 'Fundo azul bem claro; aba mais escura', 'Anel de 3 px', 'Azul cheio, com letra branca', 'Não existe: o filtro sem resultado mostra o estado vazio'],
  ['Página da lista', 'Fundo névoa', 'Contorno azul', 'Anel de 3 px', 'A página atual fica azul cheia', 'Opacidade de 60% nas pontas'],
  ['Link', 'Azul com linha de 2 px', 'Azul-escuro com linha dourada', 'Anel de 3 px', 'Igual ao mouse em cima', 'Não existe: o link sem destino vira texto'],
  ['Item do menu', 'Só o texto', 'Linha dourada cresce embaixo', 'Anel de 3 px', 'Página atual: azul com a linha dourada', 'Não existe'],
];

// ------------------------------------------------------------------ estados: copia cada regra com :hover, :focus ou :active trocando a pseudoclasse por uma classe
const PSEUDO = [[/:focus-visible|:focus(?![\w-])/, 'est-foco'], [/:hover/, 'est-mouse'], [/:active/, 'est-apertado']];
const separa = (lista) => { let n = 0; let s = ''; const r = []; for (const c of lista) { if (c === '(') n += 1; if (c === ')') n -= 1; if (c === ',' && !n) { r.push(s); s = ''; } else s += c; } return [...r, s].map((x) => x.trim()); };
const copiaEstados = (texto) => {
  let saida = ''; let i = 0;
  for (let abre; (abre = texto.indexOf('{', i)) >= 0;) {
    let fim = abre + 1; for (let n = 1; n; fim += 1) { if (texto[fim] === '{') n += 1; if (texto[fim] === '}') n -= 1; }
    const seletor = texto.slice(i, abre).split(';').pop().trim(); const corpo = texto.slice(abre + 1, fim - 1); i = fim;
    if (/^@(media|container)/.test(seletor)) { const dentro = copiaEstados(corpo); if (dentro) saida += `${seletor} {\n${dentro}}\n`; }
    if (seletor.startsWith('@')) continue;
    for (const [re, classe] of PSEUDO) { const com = separa(seletor).filter((s) => re.test(s)).map((s) => s.replace(new RegExp(re, 'g'), `.${classe}`)); if (com.length) saida += `${com.join(', ')} {${corpo}}\n`; }
  }
  return saida;
};
const ESTADOS_CSS = `/* Gerado por prototipos/fonte/telas/design-system.mjs: os estados do CSS de verdade, com classe no lugar da pseudoclasse. Só o guia de estilo usa. */\n${copiaEstados(css('componentes').replace(/\/\*[\s\S]*?\*\//g, ''))}`;

// ------------------------------------------------------------------ peças do próprio guia
const bloco = (titulo, classe, texto, corpo, fundo = '') => h`<div class="guia__bloco"><div class="guia__sobre"><h3>${titulo}</h3>${classe && `<code>${classe}</code>`}${texto && `<p>${texto}</p>`}</div><div class="guia__palco${fundo && ` ${fundo}`}">${corpo}</div></div>`;
const peca = (nome, corpo, parada = false) => `<div class="guia__peca"><div${parada ? ' inert' : ''}>${corpo}</div><p class="guia__nome">${nome}</p></div>`;
// cinco estados lado a lado. Só o primeiro responde ao mouse; os outros ficam parados no estado que mostram
const emEstados = (faz, lista = ['default', 'hover', 'focus', 'active', 'disabled']) => h`<div class="guia__estados">${lista.map((nome, i) => peca(nome, faz({ hover: 'est-mouse', focus: 'est-foco', active: 'est-apertado' }[nome] || '', nome === 'disabled' ? ' disabled' : '', nome), i > 0))}</div>`;
const entradaEm = (opcoes) => (classe, desligado, nome) => campo('E-mail', { nome: `exemplo-${nome}`, obrigatorio: null, valor: nome === 'active' ? 'marina@exemplo.com' : '', ...opcoes, classe: nome === 'erro' ? 'campo--erro' : '', extra: `${desligado}${nome === 'erro' ? ' aria-invalid="true"' : ''}`, erro: 'Digite um e-mail completo, como nome@exemplo.com.' }).replace('class="entrada"', `class="entrada ${nome === 'active' ? 'est-foco' : classe}"`);
const cota = (texto) => `<span class="cota" aria-hidden="true"><span>${texto}</span></span>`;
const tela = (largura, altura, src, nome, texto) => h`<figure class="guia__tela" style="--largura: ${largura}; --altura: ${altura}"><div class="guia__quadro" data-largura="${largura}" inert><iframe src="~/${src}" title="${nome}" loading="lazy" tabindex="-1"></iframe></div><figcaption>${texto} <a class="link" href="~/${src}">Abrir a moldura</a></figcaption></figure>`;
const amostra = (n, mais = '') => `style="background: ${valor(n)}; color: ${valor(contraste('branco', n) >= contraste('azul-noite', n) ? 'branco' : 'azul-noite')}${mais}"`;
const parada = (html) => html.replace(/^<dialog class="janela"/, '<div class="janela"').replace(/<\/dialog>$/, '</div>');
const PUBLICOS = EVENTOS.filter((e) => !e.privado); const PRIVADO = EVENTOS.find((e) => e.privado);
const nomesIcones = readdirSync(join(SITE, 'assets/icones')).filter((f) => f.endsWith('.svg')).map((f) => f.replace('.svg', ''));

// ------------------------------------------------------------------ seções
const SECOES = [
  ['marca', 'Marca', 'O brasão e o nome andam juntos. O nome é escrito em Palanquin Bold, como no site antigo.', h`
    <ul class="guia__marcas lista-limpa">${[['', 'marca.svg', 'Em fundo claro'], ['fundo-noite', 'marca-branca.svg', 'Em azul-noite'], ['fundo-azul', 'marca-branca.svg', 'Em azul'], ['fundo-ouro', 'brasao-azul-noite.svg', 'Em dourado, uma cor só']].map(([f, arq, t]) => `<li class="${f}"><img src="~/assets/img/marca/${arq}" alt="Marca do CIMOL" loading="lazy"><p>${t}<br><code>${arq}</code></p></li>`)}</ul>
    <ul class="marcas guia__regras lista-limpa"><li>O brasão tem no mínimo 40 px de altura na tela.</li><li>Deixe livre em volta pelo menos um quarto da altura do brasão.</li><li>Não mude as cores, não incline e não ponha sombra.</li><li>No favicon fica só o átomo, porque o escudo não se lê em 16 px.</li></ul>`],
  ['assinaturas', 'Assinaturas', 'Quatro coisas que só o CIMOL tem. Uma ou duas por tela bastam.', h`
    ${bloco('Sinaleira com contador', '.sinaleira', 'Lembra a primeira sinaleira com contador digital do Brasil, montada na escola. Diz se algo está aberto, perto do prazo ou encerrado. A luz nunca aparece sem a frase.', h`<div class="guia__sinaleiras">${[['verde', '14', 'dias para o fim das inscrições', 'Está aberto'], ['amarelo', '3', 'dias para o fim da matrícula', 'O prazo está perto'], ['vermelho', '', 'Inscrições de 2027 encerradas', 'Já passou, ou a conta não tem acesso']].map(([estado, numero, frase, nota]) => sinaleira({ estado, numero, frase, nota }))}</div>`)}
    ${bloco('Data no quadrado dourado', '.data', 'Vem do site antigo. Marca notícias e eventos. O quadrado listrado é de evento interno.', h`<div class="guia__fila"><div class="cotado">${quadroData('2027-02-15')}${cota('76 px')}</div>${quadroData('2019-11-07', { comAno: true })}${quadroData('2019-10-01', { semDia: true })}${quadroData('2027-03-24').replace('class="data', 'class="data data--privada')}</div>`)}
    ${bloco('Bancada', '.bancada', 'Duas barras desencontradas, azul e dourada, que apoiam as pessoas recortadas. A foto é sempre sem fundo e termina na cintura ou no joelho, atrás da barra.', h`<div class="guia__bancada fundo-azul">${atomo('guia__atomo-peca')}${foto('pessoas/informatica', 'Estudante sorridente segurando um notebook', { sizes: '320px' })}<div class="bancada"></div></div>`, 'guia__palco--cheio')}
    ${bloco('Lema', '.lema', 'Três linhas desencontradas, em maiúsculas, com a última em dourado. É a única frase toda em maiúsculas do site: fica na Início, na entrada e no rodapé. A letra é Palanquin Bold, com ' + medida('texto-lema').join(' px no celular e ') + ' px no computador.', '<p class="lema"><span>Tecnicamente,</span><span>sua melhor</span><span>opção.</span></p>', 'fundo-azul')}`],
  ['cores', 'Cores', '', h`
    <div class="guia__proporcao" role="img" aria-label="Quanto usar de cada cor: branco 45%, azul 25%, azul-noite 12%, névoa 10% e dourado 8%">${[['branco', 45], ['azul', 25], ['azul-noite', 12], ['nevoa', 10], ['dourado', 8]].map(([n, p]) => `<span ${amostra(n, `; flex: ${p}`)} data-parte="${p}%"></span>`)}</div>
    <p class="guia__nota">Quanto usar de cada cor numa página pública. O dourado é o mais raro, e é por isso que funciona.</p>
    ${CORES.map(([nome, texto, lista]) => h`<div class="guia__bloco"><div class="guia__sobre"><h3>${nome}</h3><p>${texto}</p></div><ul class="guia__cores lista-limpa" style="--colunas: ${Object.keys(lista).length === 8 ? 4 : Math.min(6, Object.keys(lista).length)}; --celular: ${Object.keys(lista).length === 8 ? 2 : 3}">${Object.entries(lista).map(([n, uso]) => h`<li><span class="guia__cor" ${amostra(n)}></span><code>--${n}</code><span>${valor(n)}</span><span>${uso}</span></li>`)}</ul></div>`)}`],
  ['contraste', 'Contraste', 'Todo par de texto e fundo passa do mínimo da WCAG AA: 4,5 no texto normal e 3 em título grande, borda e desenho. A conta é refeita a cada montagem.', h`
    <div class="guia__contraste"><table class="tabela guia__pares"><caption class="visually-hidden">Pares de cor e contraste</caption><thead><tr><th scope="col">Amostra</th><th scope="col">Texto</th><th scope="col">Fundo</th><th scope="col">Onde aparece</th><th scope="col">Contraste</th><th scope="col">Mínimo</th></tr></thead><tbody>${PARES.map((p) => h`<tr><th scope="row"><span class="guia__par" style="background: ${valor(p.b)}; color: ${valor(p.a)}">Aa</span></th><td><code>--${p.a}</code></td><td><code>--${p.b}</code></td><td>${p.onde}</td><td><strong>${virgula(p.c, 1)}</strong></td><td>${virgula(p.minimo, p.minimo % 1 ? 1 : 0)}</td></tr>`)}</tbody></table></div>`],
  ['letras', 'Letras', 'Barlow Condensed nos títulos e botões. Palanquin no texto, no lema e no nome da escola. As duas ficam na pasta do site, sem pedir nada a outro servidor.', h`
    <div class="guia__fontes"><div class="fundo-ouro"><p class="guia__aa">Aa</p><p>Barlow Condensed, 600 e 700</p></div><div class="fundo-azul"><p class="guia__aa guia__aa--texto">Aa</p><p>Palanquin, 400, 500, 600 e 700</p></div></div>
    <ul class="guia__escala lista-limpa">${NIVEIS.slice(1).map(([nome, token, letra, entrelinha, texto]) => { const [cel, pc] = medida(token); return h`<li><p style="font-family: var(--fonte-${letra.startsWith('Barlow') ? 'titulo' : 'texto'}); font-weight: ${letra.match(/\d+/)[0]}; font-size: var(--${token}); line-height: ${entrelinha.replace(',', '.')}">${texto}</p><dl><div><dt>${nome}</dt><dd>${letra}</dd></div><div><dt>Celular</dt><dd>${cel} px</dd></div><div><dt>Computador</dt><dd>${pc} px</dd></div><div><dt>Entrelinha</dt><dd>${entrelinha}</dd></div></dl></li>`; })}</ul>`],
  ['espaco', 'Espaço e grade', 'Todo espaço é múltiplo de 4 px. A grade é a do Bootstrap: 12 colunas a partir de 768 px e 4 colunas no celular.', h`
    ${bloco('Escala', '--esp-1 a --esp-9', '', h`<ul class="guia__espacos lista-limpa">${Object.keys(TOKENS).filter((n) => /^esp-/.test(n)).map((n) => `<li><code>--${n}</code><span style="width: var(--${n})"></span>${virgula(px(valor(n), 0))} px</li>`)}</ul>`)}
    ${bloco('Colunas', '.container, .row e .col-*', 'O espaço entre colunas é de 24 px.', h`<p class="guia__nome">12 colunas no computador</p><div class="guia__colunas" style="--n: 12">${Array.from({ length: 12 }, (_, i) => `<span>${i + 1}</span>`)}</div><p class="guia__nome">4 colunas no celular</p><div class="guia__colunas guia__colunas--celular" style="--n: 4">${Array.from({ length: 4 }, (_, i) => `<span>${i + 1}</span>`)}</div>`)}
    <div class="guia__contraste"><table class="tabela tabela--blocos"><caption>Largura do conteúdo em cada tela</caption><thead><tr><th scope="col">Tela</th><th scope="col">Conteúdo</th><th scope="col">Colunas</th><th scope="col">Classe</th></tr></thead><tbody>${FAIXAS.map(([a, b, c, d]) => `<tr><th scope="row">${a}</th><td data-rotulo="Conteúdo">${b}</td><td data-rotulo="Colunas">${c}</td><td data-rotulo="Classe"><code>${d}</code></td></tr>`)}</tbody></table></div>
    <ul class="marcas guia__regras lista-limpa"><li>Todo botão e link solto tem 44 px de altura ou mais; o tamanho padrão é 48 px (<code>--toque</code>).</li><li>Cantos retos e sem sombra. Só a sinaleira tem canto redondo, porque a de verdade tem.</li></ul>`],
  ['icones', 'Ícones', `São ${nomesIcones.length} ícones em SVG: ${nomesIcones.length - 2} do Bootstrap Icons e 2 feitos para a escola, o do integrado e o do concomitante. Eles pegam a cor do texto. Ícone sozinho num botão precisa de <code>aria-label</code>.`, h`<ul class="guia__icones lista-limpa">${nomesIcones.map((n) => `<li>${icone(n)}<span>${n}</span></li>`)}</ul>`],
  ['imagens', 'Imagens', 'Tamanhos para quem envia fotos pelo painel. O sistema gera as versões menores em WebP e corta pelo meio.', h`<div class="guia__contraste"><table class="tabela tabela--blocos"><caption class="visually-hidden">Tamanho das imagens</caption><thead><tr><th scope="col">Imagem</th><th scope="col">Enviar com</th><th scope="col">Arquivo</th><th scope="col">Versões geradas</th></tr></thead><tbody>${IMAGENS.map(([a, b, c, d]) => `<tr><th scope="row">${a}</th><td data-rotulo="Enviar com">${b}</td><td data-rotulo="Arquivo">${c}</td><td data-rotulo="Versões geradas">${d}</td></tr>`)}</tbody></table></div>
    <ul class="marcas guia__regras lista-limpa"><li>Toda foto tem texto alternativo que descreve a cena. Foto só de enfeite leva <code>alt</code> vazio.</li><li>Foto de estudante só entra com autorização de imagem assinada.</li></ul>`],
  ['botoes', 'Botões', 'O texto diz o que vai acontecer, com verbo: “Salvar”, “Excluir”, “Ver como se inscrever”. O recado que vem depois usa a mesma palavra.', h`
    ${[['primario', 'Salvar', 'Primário', 'A ação principal da tela. Um por tela.'], ['destaque', 'Novo evento', 'Destaque', 'Inscrição no site e “Novo” no painel.'], ['secundario', 'Cancelar', 'Secundário', 'A segunda ação. Pega a cor do texto em volta.'], ['fantasma', 'Limpar filtros', 'Fantasma', 'Ação pequena: limpar, fechar, editar.'], ['perigo', 'Excluir', 'Perigo', 'Só dentro da janela que pede confirmação.']].map(([t, texto, nome, uso]) => bloco(nome, `.botao--${t}`, uso, emEstados((c, d) => `<button class="botao botao--${t} ${c}" type="button"${d}>${texto}</button>`)))}
    ${bloco('Em fundo escuro', '', 'O anel de foco fica dourado sozinho, pela variável <code>--foco</code> do fundo.', h`<div class="guia__estados">${[['primeira ação', 'destaque', ''], ['segunda ação', 'secundario', ''], ['focus', 'secundario', 'est-foco']].map(([n, t, c]) => peca(n, `<button class="botao botao--${t} ${c}" type="button">Ver os cursos</button>`, !!c))}</div>`, 'fundo-azul')}
    ${bloco('Tamanhos', '.botao--pequeno, .botao--icone e .botao--largo', '', h`<div class="guia__fila"><button class="botao botao--primario" type="button">Normal, 52 px</button><button class="botao botao--primario botao--pequeno" type="button">Pequeno, 44 px</button><button class="botao botao--secundario botao--icone" type="button" aria-label="Editar">${icone('pencil')}</button><button class="botao botao--destaque" type="button">${icone('plus-lg')}Com ícone</button></div>`)}`],
  ['formularios', 'Formulários', 'O rótulo fica sempre em cima e nunca some. Campo que não é obrigatório diz “(opcional)”. O erro explica como corrigir e o foco vai para o primeiro campo errado.', h`
    ${bloco('Campo de texto', '.campo e .entrada', '', emEstados(entradaEm({ tipo: 'email' }), ['default', 'hover', 'focus', 'active', 'disabled', 'erro']))}
    ${bloco('Lista de opções', 'select.entrada', '', emEstados(entradaEm({ opcoes: ['Escolha', 'Integrado', 'Concomitante'] }), ['default', 'hover', 'focus', 'disabled', 'erro']).replaceAll('E-mail', 'Modalidade').replaceAll('Digite um e-mail completo, como nome@exemplo.com.', 'Escolha uma modalidade.'))}
    ${bloco('Caixa de marcar', '.marcar', 'Para ligar uma opção sozinha ou marcar várias.', emEstados((c, d, n) => marcar('Manter conectado', { nome: `marcar-${n}`, marcado: n === 'active', extra: `class="${c}"${d}` })))}
    ${bloco('Opção', '.marcar com type="radio"', 'Para escolher uma só.', emEstados((c, d, n) => marcar('Estudante', { nome: `opcao-${n}`, tipo: 'radio', marcado: n === 'active', extra: `class="${c}"${d}` })))}
    ${bloco('Liga e desliga', '.chave', 'Vale na hora, sem salvar.', emEstados((c, d, n) => chave('Dia inteiro', { nome: `chave-${n}`, marcado: n === 'active', extra: `class="${c}"${d}` })))}
    ${bloco('Escolha em blocos', '.escolha', 'Para decisões que mudam quem vê o conteúdo. O privado, quando escolhido, fica escuro e listrado.', escolha('visibilidade', 'Quem vê', [['publico', 'Público', 'Aparece no site.', 'globe2', true], ['privado', 'Só para a equipe', 'Só quem entra com a conta de servidor.', 'lock-fill', false, 'escolha__item--privado']]))}
    ${bloco('Envio de vários arquivos', '.envio', 'Aceita clicar ou arrastar. Cada foto enviada ganha legenda, ordem e a opção de ser a capa.', h`<div class="guia__estados guia__estados--largos">${[['default', ''], ['hover, ou arquivo por cima', 'est-mouse'], ['focus', 'est-foco']].map(([n, c], i) => peca(n, envio('.jpg,.png,.webp', 'Escolha as fotos ou solte aqui', 'JPG, PNG ou WebP, até 5 MB cada').replace('class="envio"', `class="envio ${c === 'est-mouse' ? c : ''}"`).replace('class="visually-hidden"', `class="visually-hidden ${c === 'est-foco' ? c : ''}"`), i > 0))}</div>
      <ul class="fotos lista-limpa">${[['escola/feintec', 'Grupo de estudantes com o trabalho apresentado na Feintec', 'Vencedores da 11ª Feintec'], ['escola/mostra-faccat', 'Estudantes e professores com certificados e a bandeira do CIMOL', 'Equipe de Mecânica na Faccat'], ['escola/oficina', 'Oficina com máquinas e bancadas', '']].map(([arq, alt, legenda], i) => h`<li class="foto-enviada${!i && ' foto-enviada--capa'}"><div class="foto-enviada__quadro">${foto(arq, alt, { sizes: '260px' })}<span class="foto-enviada__pega" aria-hidden="true">${icone('grip-vertical')}</span><label class="foto-enviada__capa"><input type="radio" name="capa"${!i && ' checked'}>${icone('star-fill')}Capa</label></div><input class="entrada" value="${legenda}" placeholder="Legenda" aria-label="Legenda da foto ${i + 1}"><div class="foto-enviada__acoes"><button class="botao botao--fantasma botao--icone" type="button" aria-label="Mover a foto ${i + 1} para trás"${!i && ' disabled'}>${icone('arrow-left')}</button><button class="botao botao--fantasma botao--icone" type="button" aria-label="Mover a foto ${i + 1} para a frente"${i === 2 && ' disabled'}>${icone('arrow-right')}</button><button class="botao botao--fantasma botao--icone" type="button" aria-label="Tirar a foto ${i + 1}">${icone('trash')}</button></div></li>`)}</ul>`)}
    ${bloco('Teste a validação', 'form[data-valida]', 'Envie vazio para ver os erros. Preencha e envie para ver o recado de sucesso.', h`<form class="formulario" data-valida data-recado="Mensagem enviada.">${campo('Nome', { nome: 'teste-nome', dica: 'Nome e sobrenome.', erro: 'Digite o seu nome.', extra: 'autocomplete="off"' })}${campo('E-mail', { nome: 'teste-email', tipo: 'email', dica: 'A resposta chega por aqui.', erro: 'Digite um e-mail completo, como nome@exemplo.com.', extra: 'autocomplete="off"' })}<div class="acoes formulario__largo">${envia('Enviar')}</div></form>`)}`],
  ['filtros', 'Filtros, abas e páginas', '', h`
    ${bloco('Filtro', '.filtro', 'Uma escolha por vez, sem precisar de botão para aplicar.', emEstados((c, d, n) => `<label class="filtro"><input type="radio" class="${c}" name="filtro-${n}"${n === 'active' ? ' checked' : ''}><span>Feiras</span></label>`, ['default', 'hover', 'focus', 'active']))}
    ${bloco('Abas', '.abas', 'No celular, cada dia da grade de horários é uma aba. As setas do teclado trocam de aba.', emEstados((c, d, n) => `<button class="abas__aba ${c}" type="button" aria-selected="${n === 'active'}" role="tab">Quarta</button>`, ['default', 'hover', 'focus', 'active']))}
    ${bloco('Páginas', '.paginas', '', emEstados((c, d, n) => `<div class="paginas"><button type="button" class="${c}" aria-label="Página 2"${n === 'active' ? ' aria-current="page"' : ''}${d}>2</button></div>`))}
    ${bloco('Link no texto', '.link', '', emEstados((c) => `<a class="link ${c}" href="#filtros">Ver o edital</a>`, ['default', 'hover', 'focus']))}`],
  ['selos', 'Selos', 'Selo informa, não é botão. A palavra está sempre escrita: a cor só ajuda a achar.', h`
    ${bloco('Modalidade', '.selo--integrado e .selo--concomitante', '', h`<div class="guia__fila">${seloModo('integrado')}${seloModo('concomitante')}</div>`)}
    ${bloco('Visibilidade', '.selo--publico e .selo--privado', 'O privado tem cadeado e listras.', h`<div class="guia__fila">${seloVisivel(false)}${seloVisivel(true)}</div>`)}
    ${bloco('Situação', '.selo--sucesso, --alerta, --erro e --neutro', '', h`<div class="guia__fila">${selo('sucesso', 'Publicada', 'check-lg')}${selo('neutro', 'Rascunho', 'pencil')}${selo('alerta', 'Falta a foto', 'exclamation-circle-fill')}${selo('erro', 'E-mail repetido', 'exclamation-circle-fill')}</div>`)}
    ${bloco('Categoria de notícia', '.selo--categoria', '', h`<div class="guia__fila">${Object.keys(CATEGORIAS).map(seloCategoria)}</div>`)}
    ${bloco('Tipo de evento', '.selo--categoria', '', h`<div class="guia__fila">${Object.keys(TIPOS).map(seloTipo)}</div>`)}`],
  ['cartoes', 'Cartões', 'Cada conteúdo tem um cartão com desenho próprio. O cartão inteiro é clicável.', h`
    ${bloco('Notícia', '.noticia', 'Foto deitada, data no canto, selo da categoria e título.', h`<div class="guia__noticias">${[NOTICIAS[3], NOTICIAS[4], NOTICIAS[5]].map((n) => cartaoNoticia(n, { nivel: 'h4' }))}</div>`)}
    ${bloco('Curso', '.cartaz', 'Uma pessoa recortada por curso. As cores se alternam no mosaico e o selo mostra a modalidade.', h`<ul class="mosaico guia__mosaico lista-limpa">${[CURSOS[6], CURSOS[0], CURSOS[4]].map((c) => cartaz(c).replaceAll('h2>', 'h4>').replace(/ style="view-transition-name[^"]*"/, ''))}</ul>`, 'guia__palco--cheio')}
    ${bloco('Evento, documento e comunicado', '.evento e .arquivo', '', h`<ol class="lista-limpa">${linhaEvento(PUBLICOS[2])}${linhaEvento(PRIVADO, seloVisivel(true))}</ol><ul class="lista-limpa guia__solta"><li class="arquivo">${icone('file-earmark-pdf')}<div><h4 class="arquivo__nome"><a href="#cartoes">Lista de documentos para a matrícula</a></h4><p>PDF, 180 KB</p></div>${icone('download')}</li><li class="arquivo">${icone('megaphone')}<div><h4 class="arquivo__nome"><a href="#cartoes">${COMUNICADOS[0].titulo}</a> ${selo('alerta', 'Novo')}</h4><p>${COMUNICADOS[0].autor}</p></div>${icone('chevron-right')}</li></ul>`)}`],
  ['avisos', 'Avisos e estado vazio', 'O aviso diz o que aconteceu e o que fazer. Sem “ops” e sem pedir desculpa.', h`
    ${bloco('Aviso', '.aviso', '', h`<div class="guia__pilha">${aviso('sucesso', 'Notícia publicada. Ela já aparece no site.')}${aviso('info', 'As datas de 2028 saem no calendário da Seduc.')}${aviso('alerta', 'O link vale por 1 hora. Depois, peça outro.')}${aviso('erro', 'E-mail ou senha errados. Confira e tente de novo.')}</div>`)}
    ${bloco('Recado', '.recado', 'Aparece no canto por 5 segundos, depois de salvar, excluir ou copiar.', h`<div class="guia__fila"><div class="recado guia__recado">${icone('check-circle-fill')}<span>Comunicado salvo.</span></div><form data-valida data-recado="Comunicado salvo."><button class="botao botao--secundario" type="submit">Mostrar no canto</button></form></div>`)}
    ${bloco('Vazio', '.vazio', 'Lista sem nada mostra o próximo passo.', vazio('search', 'Nada com esse filtro', 'Tente outra palavra ou limpe os filtros.', '<button class="botao botao--secundario" type="button">Limpar filtros</button>').replaceAll('h2>', 'h4>'))}`],
  ['navegacao', 'Navegação', 'Três molduras, uma para cada área. O conteúdo de cada tela entra no lugar das colunas.', h`
    <div class="guia__telas">${tela(1440, 900, 'molduras/publica.html', 'Topo público no computador', 'Site público, no computador.')}${tela(375, 812, 'molduras/publica.html', 'Topo público no celular', 'No celular.')}</div>
    <div class="guia__telas">${tela(1440, 900, 'molduras/restrita.html', 'Área do servidor no computador', 'Estudante e servidor: menu com três itens e a conta.')}${tela(375, 812, 'molduras/restrita.html', 'Área do servidor no celular', 'No celular.')}</div>
    <div class="guia__telas">${tela(1440, 900, 'molduras/painel.html', 'Painel no computador', 'Painel: menu lateral que recolhe, caminho e conta em cima.')}${tela(375, 812, 'molduras/painel.html', 'Painel no celular', 'No celular.')}</div>
    ${bloco('Item do menu', '.nav-principal__item', '', emEstados((c, d, n) => `<div class="nav-principal__item ${c === 'est-mouse' ? c : ''}"><a class="${c === 'est-foco' ? c : ''}" href="#navegacao"${n === 'active' ? ' aria-current="true"' : ''}><span>Cursos</span></a></div>`, ['default', 'hover', 'focus', 'active']))}
    ${bloco('Migalhas', '.migalhas', 'Em toda página interna, menos na Início e na entrada.', migalhas([['Cursos', '#navegacao'], ['Técnico em Informática']], ['Início', '#navegacao']))}
    ${bloco('Rodapé', '.rodape', '', rodapePublico(), 'guia__palco--cheio')}`],
  ['tabelas', 'Tabelas', 'Quando o lugar fica com menos de 760 px, cada linha vira um bloco com o rótulo ao lado do valor. Quem decide é a largura do lugar, não a da tela.', h`
    <div class="guia__tabelas">${['', 'guia__palco--estreito'].map((c, i) => `<div class="guia__palco ${c}">${tabela(i ? 'Usuários em lugar estreito' : 'Usuários em lugar largo', ['Nome', 'Matrícula', 'Perfil', 'Situação', ''], USUARIOS.slice(0, 3).map(([nome, , mat, perfil, , ativo]) => ({ celulas: [nome, mat, perfil, ativo ? selo('sucesso', 'Ativa', 'check-lg') : selo('neutro', 'Inativa')], acoes: `<button class="botao botao--fantasma botao--icone" type="button" aria-label="Editar ${nome}">${icone('pencil')}</button><button class="botao botao--fantasma botao--icone botao--excluir" type="button" aria-label="Excluir ${nome}">${icone('trash')}</button>` })))}</div>`)}</div>`],
  ['janelas', 'Janela e galeria', '', h`
    ${bloco('Janela', 'dialog.janela', 'Para confirmar uma exclusão ou preencher algo curto. Fecha com Esc, no X ou clicando fora. O foco começa no botão que não destrói nada.', h`<div class="guia__janela">${parada(janela('exemplo-parado', 'Excluir “Feintec 2027”?', h`<div class="janela__corpo"><p>O evento sai do calendário público. Não dá para desfazer.</p></div><div class="janela__pe"><button class="botao botao--secundario" type="button">Cancelar</button><button class="botao botao--perigo" type="button">Excluir</button></div>`))}</div><button class="botao botao--primario" type="button" data-abre="exemplo-janela">Abrir a janela</button>`)}
    ${janela('exemplo-janela', 'Excluir “Feintec 2027”?', h`<div class="janela__corpo"><p>O evento sai do calendário público. Não dá para desfazer.</p></div><div class="janela__pe"><button class="botao botao--secundario" type="button" data-fecha autofocus>Cancelar</button><button class="botao botao--perigo" type="button" data-fecha>Excluir</button></div>`)}
    ${bloco('Galeria', '.galeria e dialog.ampliada', 'Clique numa foto. As setas do teclado passam para a próxima.', galeria([{ foto: 'escola/laboratorio-eletronica', alt: 'Bancadas do laboratório de Eletrônica', nome: 'Laboratório de Eletrônica' }, { foto: 'escola/oficina', alt: 'Oficina com máquinas e bancadas', nome: 'Oficina' }, { foto: 'escola/sala-de-aula', alt: 'Sala de aula com carteiras azuis', nome: 'Sala de aula' }], 'guia__galeria'))}`],
  ['calendario', 'Calendário e horários', '', h`
    ${bloco('Mês e lista', '.calendario', 'O dia com evento fica dourado. O dia só com evento interno fica listrado e só aparece para a equipe.', h`<div class="calendario calendario--compacto" data-calendario="compacto">${dadosCalendario(PUBLICOS)}</div>`)}
    ${bloco('Aula', '.dias__aula', 'A matéria técnica é azul, a do Ensino Médio é clara e a aula de agora é dourada.', h`<ol class="lista-limpa guia__aulas">${[['dias__aula--tecnica', 'Programação Web', 'Laboratório 3', 'Matéria do curso técnico'], ['', 'Matemática', 'Sala 12', 'Matéria do Ensino Médio'], ['aula--agora', 'Banco de Dados', 'Laboratório 1', 'Aula de agora']].map(([c, nome, sala, nota]) => `<li class="dias__aula ${c}"><span class="dias__hora">7h30<span>9h10</span></span><span class="dias__materia"><strong>${nome}</strong><span>${sala}</span><span>${nota}</span></span></li>`)}</ol>`, 'dias guia__dias')}`],
  ['movimento', 'Movimento', 'O que se mexe responde a uma ação da pessoa. A exceção é a sinaleira da Início, que balança e conta uma vez, quando a página abre.', h`<div class="guia__contraste"><table class="tabela tabela--blocos"><caption class="visually-hidden">Movimentos</caption><thead><tr><th scope="col">O que se mexe</th><th scope="col">Quando</th><th scope="col">Tempo</th></tr></thead><tbody>${[['Botão, campo e filtro', 'Mouse, foco ou toque', '<span>0,16 s, <code>--rapido</code></span>'], ['Janela e recado', 'Ao abrir', '<span>0,42 s, <code>--medio</code></span>'], ['Submenu e menu da conta', 'Ao abrir', '0,22 s'], ['Foto do cartão', 'Mouse em cima', '0,6 s'], ['Mês do calendário', 'Ao trocar de mês', '0,32 s'], ['Troca de página', 'Ao seguir um link', '0,34 s, transição nativa do navegador'], ['Sinaleira da Início', 'Uma vez, ao abrir', '1,5 s']].map(([a, b, c]) => `<tr><th scope="row">${a}</th><td data-rotulo="Quando">${b}</td><td data-rotulo="Tempo">${c}</td></tr>`)}</tbody></table></div>
    <ul class="marcas guia__regras lista-limpa"><li>Todas usam a mesma curva, <code>--curva</code>: começa rápido e assenta.</li><li>Com “reduzir movimento” ligado no aparelho, tudo aparece pronto.</li></ul>`],
  ['nomes', 'Como dar nome', 'Classes em português, no padrão BEM: bloco, parte e variação. Tokens começam pelo grupo.', h`<div class="guia__codigos"><pre><code>.noticia             bloco
.noticia__foto       parte do bloco
.noticia--principal  variação do bloco</code></pre><pre><code>--azul-escuro    cor e tom
--erro-fundo     grupo e uso
--texto-h2       grupo e nível
--esp-4          grupo e passo da escala</code></pre></div>
    <ul class="marcas guia__regras lista-limpa"><li>Cor, letra e espaço vêm sempre de um token. Se faltar um, crie em <code>tokens.css</code>.</li><li>Um componente novo entra em <code>componentes.css</code> se for usado em duas áreas; se não, no arquivo da área.</li><li>O Bootstrap fica numa camada abaixo, então o CSS do CIMOL sempre vence, sem <code>!important</code>.</li></ul>`],
];

const guia = () => h`
<header class="guia__topo fundo-azul">${atomo('guia__atomo')}<div class="container guia__abertura">
  <div class="guia__titulo"><p class="marca marca--clara" translate="no"><img src="~/assets/img/marca/brasao.svg" alt="" width="40" height="54"><span>CIMOL</span></p>
    <h1>Design system</h1><p class="destaque">As cores, as letras e as peças que montam o portal. Os exemplos usam o CSS de verdade: se um token mudar, esta página muda junto.</p></div>
  <div class="guia__mostruario" aria-hidden="true"><div class="fundo-noite"><img src="~/assets/img/marca/brasao.svg" alt=""></div><div class="fundo-ouro"><b>Aa</b></div><div class="guia__luzes" data-estado="verde"><span class="sinaleira__luzes"><span class="sinaleira__luz" data-luz="vermelho"></span><span class="sinaleira__luz" data-luz="amarelo"></span><span class="sinaleira__luz" data-luz="verde"></span></span></div><div class="guia__claro">${quadroData('2027-02-15')}</div><div class="guia__escuro-ouro">${icone('gear-wide-connected')}</div><div class="fundo-noite guia__visor"><span class="sinaleira__visor" data-visor="27"></span></div></div>
</div></header>
<div class="container guia">
  <nav class="guia__indice" aria-label="Seções do guia"><ul class="lista-limpa">${SECOES.map(([id, titulo]) => `<li><a href="#${id}">${titulo}</a></li>`)}</ul></nav>
  <main class="guia__miolo" id="conteudo" tabindex="-1">${SECOES.map(([id, titulo, texto, corpo]) => h`<section class="guia__secao" id="${id}" aria-labelledby="t-${id}"><h2 id="t-${id}">${titulo}</h2>${texto && `<p class="guia__intro">${texto}</p>`}${corpo}</section>`)}</main>
</div>`;

// ------------------------------------------------------------------ docs/design/DESIGN_TOKENS.md
const linhas = (cabeca, corpo) => `| ${cabeca.join(' | ')} |\n|${cabeca.map(() => ' :--- |').join('')}\n${corpo.map((l) => `| ${l.join(' | ')} |`).join('\n')}\n`;
const grupo = (re) => Object.keys(TOKENS).filter((n) => re.test(n));
const DOC = `# Design tokens do CIMOL

Gerado por \`node prototipos/fonte/montar.mjs\` a partir de [tokens.css](../../prototipos/site/assets/css/tokens.css). Para mudar um valor, mude o CSS e rode o comando. As peças prontas estão em [design-system.html](../../prototipos/site/design-system.html).

## Nomes

- Os tokens são variáveis CSS em português, com hífen: \`--grupo-uso\` ou \`--cor-tom\`.
- As classes seguem o BEM: \`.noticia\`, \`.noticia__foto\`, \`.noticia--principal\`.
- Cor, letra e espaço vêm sempre de um token.

## Cores

${CORES.map(([nome, texto, lista]) => `### ${nome}\n\n${texto}\n\n${linhas(['Token', 'Valor', 'Uso'], Object.entries(lista).map(([n, uso]) => [`\`--${n}\``, `\`${valor(n)}\``, uso]))}`).join('\n')}
## Contraste

O mínimo é o da WCAG AA: 4,5 no texto normal e 3 em título grande, borda e desenho. A montagem para se um par ficar abaixo.

${linhas(['Texto', 'Fundo', 'Onde aparece', 'Contraste', 'Mínimo'], PARES.map((p) => [`\`--${p.a}\``, `\`--${p.b}\``, p.onde, virgula(p.c, 2), virgula(p.minimo, p.minimo % 1 ? 1 : 0)]))}
## Letras

As fontes ficam em \`assets/fonts/\`, em WOFF2. Barlow Condensed e Palanquin têm licença SIL Open Font License.

${linhas(['Nível', 'Token', 'Letra', 'Celular (375 px)', 'Computador (1440 px)', 'Entrelinha'], NIVEIS.map(([nome, token, letra, entrelinha]) => { const [cel, pc] = medida(token); return [nome, `\`--${token}\``, letra, `${cel} px`, `${pc} px`, entrelinha]; }))}
## Espaço

${linhas(['Token', 'Valor', 'Em px'], [...grupo(/^esp-/).map((n) => [`\`--${n}\``, `\`${valor(n)}\``, virgula(px(valor(n), 0))]), ['`--secao`', `\`${valor('secao')}\``, `${medida('secao').join(' no celular e ')} no computador`]])}
## Grade

É a do Bootstrap 5.3, com 24 px entre as colunas.

${linhas(['Tela', 'Conteúdo', 'Colunas', 'Classe'], FAIXAS.map(([a, b, c, d]) => [a, b, c, d]))}
## Medidas e movimento

${linhas(['Token', 'Valor', 'Uso'], [['altura-topo', 'Altura da barra do topo; 68 px no celular'], ['toque', 'Altura padrão de botão de ícone e item de menu'], ['barra', 'Espessura das barras da bancada'], ['lateral', 'Largura do menu do painel; 76 px recolhido'], ['rapido', 'Mouse, foco e toque'], ['medio', 'Janela e recado'], ['curva', 'Curva de todos os movimentos']].map(([n, uso]) => [`\`--${n}\``, `\`${valor(n)}\``, uso]))}
## Estados

${linhas(['Componente', 'default', 'hover', 'focus', 'active', 'disabled'], ESTADOS_EM_PALAVRAS)}
O anel de foco é azul em fundo claro e dourado em fundo escuro. Quem define é o fundo, pela variável \`--foco\`.
`;

// as mesmas cores, letras e espaços no formato do plugin do Figma (prototipos/figma)
const caminho = Object.fromEntries(CORES.flatMap(([g, , lista]) => Object.keys(lista).map((n) => [n, `${g}/${n}`])));
export const ESTILOS_FIGMA = {
  cores: Object.keys(caminho).map((n) => { const r = TOKENS[n].match(/^var\(--([\w-]+)\)$/); return [caminho[n], r ? { igual: caminho[r[1]] } : valor(n)]; }),
  letras: NIVEIS.map(([nome, token, letra, entrelinha]) => { const [, familia, peso] = letra.match(/^(.+?) (\d+)/); return [nome, familia, Number(peso), Number(entrelinha.replace(',', '.')), px(valor(token), 375), px(token === 'texto-corpo' ? CORPO_GRANDE : valor(token), 1440)]; }),
  medidas: ['esp-1', 'esp-2', 'esp-3', 'esp-4', 'esp-5', 'esp-6', 'esp-7', 'esp-8', 'esp-9', 'toque', 'altura-topo', 'lateral'].map((n) => [`${n.startsWith('esp') ? 'Espaço' : 'Medidas'}/${n}`, px(valor(n), 0)]),
};
export const ARQUIVOS = { 'prototipo/estados.css': ESTADOS_CSS, '../../docs/design/DESIGN_TOKENS.md': DOC };
// as telas dos exemplos chegam com a issue 8: aqui os links ficam parados
const semDestino = (html) => html.replace(/href="~\/(?!molduras\/)[^"]*\.html[^"]*"/g, 'href="#"');
const colunas = (n, classe) => h`<div class="guia__colunas ${classe}" style="--n: ${n}; --alto: 440px" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`)}</div>`;
const LUGAR = colunas(12, 'd-none d-md-grid') + colunas(4, 'd-md-none'); const FRASE = 'O conteúdo de cada tela entra aqui.';
const MOLDURAS = [
  ['publica', 'Moldura pública', molduraPublica('cursos', h`<section class="secao fundo-azul"><div class="container">${migalhas([['Cursos']])}<h1>Título da página</h1><p class="destaque">${FRASE}</p></div></section><section class="secao"><div class="container">${LUGAR}</div></section>`)],
  ['restrita', 'Moldura das áreas restritas', molduraRestrita('servidor', 'painel', h`<section class="secao"><div class="container"><h1>Título da página</h1><p class="destaque">${FRASE}</p><div class="mt-4">${LUGAR}</div></div></section>`)],
  ['painel', 'Moldura do painel', molduraPainel('noticias', [['Notícias']], h`<div class="miolo__cabeca"><div><h1>Título da página</h1><p class="apoio">${FRASE}</p></div></div><section class="quadro" aria-label="Conteúdo">${LUGAR}</section>`), 'tela-admin'],
];
const comum = { grupo: 'Design system', layout: 'simples', semPainel: true };
export const TELAS = [
  { ...comum, arquivo: 'design-system.html', nome: 'Guia de estilo', titulo: 'Design system | CIMOL', corpo: semDestino(guia()), css: ['prototipo/estados', 'prototipo/guia'], js: ['calendario', 'galeria', 'prototipo/guia'], icones: [...new Set([...nomesIcones, ...ICONES_CAL])] },
  ...MOLDURAS.map(([arquivo, nome, corpo, classe]) => ({ ...comum, arquivo: `molduras/${arquivo}.html`, nome, titulo: `${nome} | CIMOL`, corpo: semDestino(corpo), css: ['prototipo/guia'], js: ['prototipo/guia'], icones: ['layout-sidebar-inset'], classe })),
];
