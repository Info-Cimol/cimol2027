// Plugin "CIMOL: montar as telas". Desenha no Figma o que extrair.mjs gravou em telas.cimol: cada caixa, texto, foto e
// ícone vira uma camada com o nome da classe do CSS, e cada link vira um clique do protótipo.
// O Figma só garante JavaScript até o ES2017 aqui dentro: nada de ?., ??, { ...x } nem catch sem parênteses.
figma.showUI(__html__, { width: 420, height: 560, themeColors: true });
figma.skipInvisibleInstanceChildren = true;

const respira = () => new Promise((r) => { setTimeout(r, 0); });
const avisa = (tipo, resto) => figma.ui.postMessage(Object.assign({ tipo }, resto));
// a etiqueta diz o que este plugin criou: na próxima montagem ele troca só isso e não mexe no resto do arquivo
const etiqueta = (no, valor) => { no.setSharedPluginData('cimol', 'papel', valor); return no; };
const papel = (no) => no.getSharedPluginData('cimol', 'papel');

let parar = false; let entrega = null; let svgs = []; let ligaTokens = true;
const pede = (pedido) => new Promise((ok) => { entrega = ok; avisa('pede', { pedido }); });

// ------------------------------------------------------------------ letras
const PESOS = { 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold' }; const fontes = {};
const carregaLetras = async () => {
  const todas = await figma.listAvailableFontsAsync(); const faltam = [];
  const acha = (familia, peso) => { const f = todas.find((x) => x.fontName.family === familia && x.fontName.style.toLowerCase().replace(/[ -]/g, '') === PESOS[peso]); return f && f.fontName; };
  ['Barlow Condensed', 'Palanquin', 'Inconsolata'].forEach((familia) => [400, 500, 600, 700].forEach((peso) => {
    const f = acha(familia, peso); if (!f && faltam.indexOf(familia) < 0) faltam.push(familia); fontes[familia + peso] = f || acha('Inter', peso) || { family: 'Inter', style: 'Regular' };
  }));
  const usadas = {}; Object.keys(fontes).forEach((k) => { usadas[fontes[k].family + fontes[k].style] = fontes[k]; }); usadas.padrao = { family: 'Inter', style: 'Regular' };
  await Promise.all(Object.keys(usadas).map((k) => figma.loadFontAsync(usadas[k]))); return faltam;
};
const fonte = (familia, peso) => fontes[familia + peso] || fontes['Palanquin400'];

// ------------------------------------------------------------------ cores, espaços e letras como variáveis e estilos
const doTexto = {}; const doFundo = {}; const estiloDe = {}; let tintas = {};
const rgba = (hex) => { const n = (i) => parseInt(hex.slice(i, i + 2), 16) / 255; return { r: n(1), g: n(3), b: n(5), a: hex.length > 7 ? n(7) : 1 }; };
const guardaTokens = async (estilos) => {
  const colecoes = await figma.variables.getLocalVariableCollectionsAsync(); const colecao = colecoes.find((c) => c.name === 'CIMOL') || figma.variables.createVariableCollection('CIMOL');
  const modo = colecao.defaultModeId; colecao.renameMode(modo, 'Padrão');
  const tem = {}; (await figma.variables.getLocalVariablesAsync()).forEach((v) => { if (v.variableCollectionId === colecao.id) tem[v.name] = v; });
  const poe = (nome, tipo, valor) => { const v = tem[nome] || figma.variables.createVariable(nome, colecao, tipo); tem[nome] = v; v.setValueForMode(modo, valor); v.setVariableCodeSyntax('WEB', `var(--${nome.split('/')[1]})`); return v; };
  estilos.cores.forEach(([nome, valor]) => {
    const v = poe(nome, 'COLOR', valor.igual ? figma.variables.createVariableAlias(tem[valor.igual]) : rgba(valor)); if (valor.igual) return;
    if (!doFundo[valor]) doFundo[valor] = v; if (!doTexto[valor] || nome.indexOf('Neutras/') === 0) doTexto[valor] = v;
  });
  estilos.medidas.forEach(([nome, valor]) => { poe(nome, 'FLOAT', valor).scopes = ['GAP', 'WIDTH_HEIGHT']; });
  const temEstilo = {}; (await figma.getLocalTextStylesAsync()).forEach((s) => { temEstilo[s.name] = s; });
  estilos.letras.forEach(([nome, familia, peso, entrelinha, cel, pc]) => [['Celular', cel], ['Computador', pc]].forEach(([onde, tamanho]) => {
    const s = temEstilo[`${onde}/${nome}`] || figma.createTextStyle(); const alto = Math.round(tamanho * entrelinha * 10) / 10;
    s.name = `${onde}/${nome}`; s.fontName = fonte(familia, peso); s.fontSize = tamanho; s.lineHeight = { unit: 'PIXELS', value: alto }; estiloDe[[familia, peso, tamanho, alto].join()] = s.id;
  }));
};
const tinta = (hex, uso) => {
  const nome = hex + uso + ligaTokens; if (tintas[nome]) return tintas[nome];
  const c = rgba(hex); let p = { type: 'SOLID', color: { r: c.r, g: c.g, b: c.b }, opacity: c.a }; const v = ligaTokens && c.a === 1 && (uso === 'texto' ? doTexto : doFundo)[hex];
  if (v) p = figma.variables.setBoundVariableForPaint(p, 'color', v);
  tintas[nome] = p; return p;
};

// ------------------------------------------------------------------ uma camada de cada tipo
const fotos = {}; const moldes = {}; const icones = {}; let cliques = []; let alvos = {}; let comEstilo = []; let recusados = [];
const texto = (d) => {
  const no = figma.createText(); const [, familia, peso, tamanho, cor, risco] = d.e[0];
  no.fontName = fonte(familia, peso); no.fontSize = tamanho; no.lineHeight = { unit: 'PIXELS', value: d.l }; no.characters = d.t; no.fills = [tinta(cor, 'texto')];
  if (d.a) no.textAlignHorizontal = d.a === 'C' ? 'CENTER' : 'RIGHT';
  const sublinha = (de, ate) => { no.setRangeTextDecoration(de, ate, 'UNDERLINE'); };
  let de = 0;
  d.e.forEach((e, i) => {
    const ate = de + e[0];
    if (i && (e[1] !== familia || e[2] !== peso)) no.setRangeFontName(de, ate, fonte(e[1], e[2])); if (i && e[3] !== tamanho) no.setRangeFontSize(de, ate, e[3]); if (i && e[4] !== cor) no.setRangeFills(de, ate, [tinta(e[4], 'texto')]);
    if (e[5]) sublinha(de, ate); de = ate;
  });
  const estilo = d.e.length === 1 && ligaTokens && estiloDe[[familia, peso, tamanho, Math.round(d.l * 10) / 10].join()]; if (estilo && !risco) comEstilo.push([no, estilo]);
  return no;
};
const pintaIcone = (no, cor) => { if ('children' in no) no.children.forEach((f) => pintaIcone(f, cor)); else if ('fills' in no && no.fills !== figma.mixed && no.fills.length) no.fills = [tinta(cor, 'fundo')]; };
const icone = (d) => {
  const no = icones[d.ic].createInstance(); const lado = Math.min(d.w, d.h); if (lado !== 16) no.resize(lado, lado);
  if (d.c && d.c !== '#0e1b33') pintaIcone(no, d.c); return no;
};
const vetor = (d) => {
  const nome = [d.g, d.w, d.h].join(); if (moldes[nome] && !moldes[nome].removed) return moldes[nome].clone();
  moldes[nome] = figma.createNodeFromSvg(svgs[d.g].replace('<svg ', `<svg width="${d.w}" height="${d.h}" `)); moldes[nome].fills = []; return moldes[nome];
};
const veste = (no, d) => {
  const pintura = d.f ? [tinta(d.f, 'fundo')] : [];
  if (d.i !== undefined && fotos[d.i]) pintura.push(d.q ? { type: 'IMAGE', scaleMode: 'CROP', imageHash: fotos[d.i], imageTransform: [[d.q[0], 0, d.q[2]], [0, d.q[1], d.q[3]]] } : { type: 'IMAGE', scaleMode: 'FILL', imageHash: fotos[d.i] });
  no.fills = pintura; if (d.r) no.cornerRadius = d.r;
  if (d.b) { no.strokes = [tinta(d.b[0], 'fundo')]; no.strokeWeight = d.b[1]; no.strokeAlign = 'INSIDE'; if (d.b[2]) no.dashPattern = [d.b[1] * 3, d.b[1] * 2]; }
  if (d.s) no.effects = [{ type: 'DROP_SHADOW', color: rgba(d.s[0]), offset: { x: d.s[1], y: d.s[2] }, radius: d.s[3], visible: true, blendMode: 'NORMAL' }];
};
// tela: { largura, id }, para saber aonde cada clique leva; sem tela (nos componentes), o clique não é ligado
const cria = (d, pai, tela) => {
  let no; let x = d.x; let y = d.y;
  if (d.t !== undefined) no = texto(d);
  else if (d.ic) { no = icone(d); const lado = Math.min(d.w, d.h); x += (d.w - lado) / 2; y += (d.h - lado) / 2; } else if (d.g !== undefined) no = vetor(d);
  else {
    no = d.k ? figma.createFrame() : figma.createRectangle(); no.resize(Math.max(d.w, 0.01), Math.max(d.h, 0.01)); veste(no, d);
    if (d.k) { no.clipsContent = !!d.c; if (d.rola) no.overflowDirection = 'HORIZONTAL'; }
  }
  no.name = d.n; if (d.o) no.opacity = d.o; pai.appendChild(no);
  if (d.a) x += (d.w - no.width) * (d.a === 'C' ? 0.5 : 1); // a letra do Figma pode sair um pouco mais larga ou estreita
  no.x = x; no.y = y; if (d.v && tela) cliques.push([no, d.v, tela]); if (d.j && tela) alvos[`${tela.id}>${d.j}|${tela.largura}`] = no.id;
  if (d.k) d.k.forEach((f) => cria(f, no, tela));
  return no;
};
const quadro = (d, nome, pai, x, y, tela) => {
  const q = figma.createFrame(); q.name = nome; q.resize(Math.max(d.w, 1), Math.max(d.h, 1)); q.clipsContent = !!tela; q.fills = d.f ? [tinta(d.f, 'fundo')] : [];
  pai.appendChild(q); q.x = x; q.y = y; d.k.forEach((f) => cria(f, q, tela)); return q;
};
const escrito = (conteudo, familia, peso, tamanho, cor, pai, x, y, largura) => {
  const no = figma.createText(); no.fontName = fonte(familia, peso); no.fontSize = tamanho; no.lineHeight = { unit: 'PERCENT', value: 130 }; no.characters = conteudo; no.fills = [tinta(cor, 'texto')];
  if (largura) { no.textAutoResize = 'HEIGHT'; no.resize(largura, no.height); } pai.appendChild(no); no.x = x; no.y = y; return no;
};
const secao = (nome, qual, cor, y) => { const s = etiqueta(figma.createSection(), qual); s.name = nome; s.fills = [tinta(cor, 'fundo')]; s.x = 0; s.y = y; return s; };

// ------------------------------------------------------------------ páginas
const abrePagina = async (nome) => {
  let p = figma.root.children.find((x) => x.name === nome);
  if (!p) { for (const x of figma.root.children) { await x.loadAsync(); if (!x.children.length && /^(Page|Página) \d+$/.test(x.name)) { p = x; break; } } if (!p) p = figma.createPage(); p.name = nome; } // a página vazia de um arquivo novo é aproveitada
  await p.loadAsync(); await figma.setCurrentPageAsync(p); return p;
};
const limpa = (p, qual) => p.children.filter((x) => papel(x) === qual).forEach((x) => x.remove());
const fim = (p) => p.children.reduce((m, x) => Math.max(m, x.y + x.height), -300) + 300;

const montaIcones = async (lista) => {
  const p = await abrePagina('Design system'); let s = p.children.find((x) => papel(x) === 'icones');
  if (!s) s = secao('Ícones', 'icones', '#ffffff', fim(p));
  s.children.forEach((c) => { if (c.type === 'COMPONENT') icones[c.name.split('/')[1]] = c; });
  Object.keys(lista).forEach((nome, i) => {
    if (icones[nome]) return;
    const c = figma.createComponentFromNode(figma.createNodeFromSvg(lista[nome].replace(/<svg[^>]*?(viewBox="[^"]*")[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" $1>')));
    c.name = `ícone/${nome}`; c.fills = []; pintaIcone(c, '#0e1b33'); s.appendChild(c); c.x = 80 + (i % 16) * 64; c.y = 80 + Math.floor(i / 16) * 64; icones[nome] = c;
  });
  s.resizeWithoutConstraints(80 + 16 * 64 + 40, 80 + Math.ceil(Object.keys(lista).length / 16) * 64 + 40);
};
const montaPecas = async (p, grupos) => {
  limpa(p, 'componentes'); const s = secao('Componentes', 'componentes', '#e9eef6', fim(p)); let y = 100; let direita = 0;
  for (let g = 0; g < grupos.length; g += 1) {
    const { variantes, fotos: novas } = await pede({ peca: g }); guardaFotos(novas);
    const feitas = variantes.map((v) => { const c = figma.createComponentFromNode(quadro(v.no, v.nome, s, 0, 0)); c.name = v.nome; return c; });
    escrito(grupos[g], 'Barlow Condensed', 700, 32, '#0e1b33', s, 100, y); y += 60;
    let um = feitas[0]; let x = 40; const alto = Math.max.apply(null, feitas.map((c) => c.height));
    if (feitas.length > 1) { um = figma.combineAsVariants(feitas, s); feitas.forEach((c) => { c.x = x; c.y = 40; x += c.width + 40; }); um.resizeWithoutConstraints(x, alto + 80); }
    um.name = grupos[g]; um.x = 100; um.y = y; y += um.height + 90; direita = Math.max(direita, um.width); avisa('andamento', { texto: `Componente ${grupos[g]}` }); await respira();
  }
  s.resizeWithoutConstraints(direita + 200, y + 40);
  // o guia de estilo, os componentes e os ícones ficam lado a lado, com o guia na frente
  const doPapel = (qual) => p.children.find((x) => papel(x) === qual); const topo = doPapel('icones').y; let lado = 0;
  ['fluxo', 'componentes', 'icones'].forEach((qual) => { const no = doPapel(qual); no.x = lado; no.y = topo; lado += no.width + 300; });
};
const guardaFotos = (novas) => Object.keys(novas).forEach((i) => { fotos[i] = figma.createImage(novas[i]).hash; });

const VAO = 140; const POR_LINHA = 6;
const montaPagina = async (dados, indice, conta) => {
  const p = await abrePagina(dados.nome); ligaTokens = !dados.wireframe; cliques = []; comEstilo = []; limpa(p, 'fluxo'); alvos = {}; const comecos = []; let y = fim(p);
  for (let f = 0; f < dados.fluxos.length; f += 1) {
    const fluxo = dados.fluxos[f]; const s = secao(fluxo.nome, 'fluxo', dados.wireframe ? '#f0f0f0' : '#e9eef6', y); let x = VAO; let topo = VAO; let alto = 0; let direita = 0;
    for (let t = 0; t < fluxo.telas.length; t += 1) {
      if (parar) return false;
      const tela = fluxo.telas[t]; const { quadros, fotos: novas } = await pede({ p: indice, f, t }); guardaFotos(novas);
      if (t && t % POR_LINHA === 0) { x = VAO; topo += alto + 300 + VAO; alto = 0; }
      const largura = quadros.reduce((m, q) => m + q.w, 100 * (quadros.length - 1));
      escrito(tela.nome, 'Barlow Condensed', 700, 64, '#0e1b33', s, x, topo); if (tela.nota) escrito(tela.nota, 'Palanquin', 400, 28, '#4a5872', s, x, topo + 92, Math.min(largura, 1440));
      let dentro = x;
      quadros.forEach((q) => { const no = quadro(q, `${tela.nome} | ${q.w}`, s, dentro, topo + 260, { largura: q.w, id: tela.id }); alvos[`${tela.id}|${q.w}`] = no.id; dentro += q.w + 100; alto = Math.max(alto, q.h); if (tela.id === fluxo.inicio) comecos.push({ nodeId: no.id, name: `${fluxo.nome}, ${q.w === 375 ? 'celular' : 'computador'}` }); });
      x += largura + VAO * 1.5; direita = Math.max(direita, x); conta(`${dados.nome}: ${tela.nome}`); await respira();
    }
    s.resizeWithoutConstraints(direita, topo + alto + 260 + VAO); y += s.height + 300;
  }
  // os cliques só podem ser ligados depois que todos os quadros existem
  for (let i = 0; i < cliques.length && !parar; i += 150) {
    await Promise.all(cliques.slice(i, i + 150).map(async ([no, vai, tela]) => {
      const rola = vai[0] === '#'; const destino = alvos[`${rola ? `${tela.id}>` : ''}${vai}|${tela.largura}`]; if (vai === tela.id || (!destino && !/^(https?:|VOLTA$)/.test(vai))) return; // o Figma não aceita um clique que leva à própria tela
      const acao = vai === 'VOLTA' ? { type: 'BACK' } : rola ? { type: 'NODE', destinationId: destino, navigation: 'SCROLL_TO', transition: { type: 'SCROLL_ANIMATE', easing: { type: 'EASE_OUT' }, duration: 0.5 } } : destino ? { type: 'NODE', destinationId: destino, navigation: 'NAVIGATE', transition: vai.split('#')[0] === tela.id.split('#')[0] ? { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 } : null, resetScrollPosition: true } : { type: 'URL', url: vai };
      try { await no.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [acao] }]); } catch (e) { recusados.push(`${tela.id} para ${vai}: ${(e && e.message) || e}`); }
    }));
    avisa('andamento', { texto: `${dados.nome}: ligando os cliques, ${Math.min(i + 150, cliques.length)} de ${cliques.length}` }); await respira();
  }
  for (let i = 0; i < comEstilo.length && !parar; i += 300) { await Promise.all(comEstilo.slice(i, i + 300).map(([no, estilo]) => no.setTextStyleIdAsync(estilo))); await respira(); }
  p.flowStartingPoints = comecos; if (dados.pecas) await montaPecas(p, dados.pecas);
  figma.viewport.zoom = 0.4; figma.viewport.center = { x: 1100, y: p.children.find((x) => papel(x) === 'fluxo').y + 750 }; // a página abre na primeira tela
  return true;
};

const monta = async (m) => {
  parar = false; tintas = {}; recusados = []; svgs = m.svgs; const inicio = Date.now();
  avisa('andamento', { texto: 'Carregando as letras' }); const faltam = await carregaLetras();
  avisa('andamento', { texto: 'Criando as cores, os espaços e os estilos de texto' }); await guardaTokens(m.estilos); ligaTokens = true;
  for (const x of m.paginas) if (x.quer || x.pecas) await abrePagina(x.nome);
  await montaIcones(m.icones);
  let feitas = 0; const conta = (nome) => { feitas += 1; avisa('andamento', { feitas, texto: nome }); };
  for (let i = 0; i < m.paginas.length; i += 1) if (m.paginas[i].quer && !(await montaPagina(m.paginas[i], i, conta))) break;
  avisa('pronto', { parou: parar, faltam, recusados, segundos: Math.round((Date.now() - inicio) / 1000) });
};

figma.ui.onmessage = (m) => {
  if (m.tipo === 'monta') monta(m).catch((e) => { avisa('erro', { texto: String((e && e.message) || e), onde: String((e && e.stack) || '') }); });
  if (m.tipo === 'para') parar = true;
  if (m.tipo === 'entrega' && entrega) { const f = entrega; entrega = null; f(m.dados); }
};
