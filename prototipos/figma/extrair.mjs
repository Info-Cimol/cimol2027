// Abre cada tela do roteiro no Chrome e grava o que está nela (caixas, textos, fotos, ícones e links) em telas.cimol,
// que o plugin desta pasta desenha no Figma em camadas editáveis. Não usa rede nem MCP.
// uso, de dentro de prototipos/:
//   node figma/extrair.mjs            tudo
//   node figma/extrair.mjs ^cursos    só as telas cujo caminho casa com a expressão, para testar
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, posix } from 'node:path';
import { SITE, AJUDA, pausa, abre, emFila, encerra } from '../ferramentas/chrome.mjs';
import { ESTILOS_FIGMA } from '../fonte/telas/design-system.mjs';
import { PAGINAS, MODELO, PECAS, VARIANTES, chave } from './roteiro.mjs';

const filtro = process.argv[2]; const SAIDA = new URL('./telas.cimol', import.meta.url);
const n2 = (v) => Math.round(v * 100) / 100;

// ------------------------------------------------------------------ dentro da página: tira o que é só do protótipo e anota o que o Chrome não conta
const prepara = async ({ atalhos, links, volta, molduras, variantes }) => {
  document.querySelectorAll(`.prototipo-abre, #prototipo${atalhos ? '' : ', .so-prototipo'}`).forEach((e) => e.remove());
  document.activeElement?.blur(); scrollTo({ top: 0, left: 0, behavior: 'instant' });
  const telas = [...document.querySelectorAll('iframe')]; if (telas.length) { telas.forEach((e) => { e.loading = 'eager'; }); await new Promise((r) => { setTimeout(r, 3000); }); }
  const fotos = [...document.images].filter((i) => i.checkVisibility()); fotos.forEach((i) => { i.loading = 'eager'; });
  await Promise.race([Promise.all(fotos.map((i) => i.decode().catch(() => 0))), new Promise((r) => { setTimeout(r, 5000); })]);
  await new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(r)); });
  const tinta = (c) => { const m = c.match(/[\d.]+/g)?.map(Number); if (!m || c === 'none') return ['none', 1]; if (c.startsWith('color(')) m.splice(0, 3, ...m.slice(0, 3).map((v) => v * 255)); return [`#${m.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`, m[3] ?? 1]; };
  // o desenho vai com as cores já resolvidas e o viewBox recortado na proporção em que aparece
  const desenho = (svg) => {
    const copia = svg.cloneNode(true); const de = [svg, ...svg.querySelectorAll('*')]; const r = svg.getBoundingClientRect();
    [copia, ...copia.querySelectorAll('*')].forEach((e, i) => {
      const s = getComputedStyle(de[i]); [...e.attributes].forEach((a) => { if (/^(class|style|aria-|focusable|data-)/.test(a.name)) e.removeAttribute(a.name); });
      if (!i) return; const [cheio, a] = tinta(s.fill); const [traco, b] = tinta(s.stroke);
      e.setAttribute('fill', cheio); if (a < 1) e.setAttribute('fill-opacity', a);
      if (traco !== 'none') { e.setAttribute('stroke', traco); e.setAttribute('stroke-width', parseFloat(s.strokeWidth)); if (b < 1) e.setAttribute('stroke-opacity', b); if (s.strokeLinecap !== 'butt') e.setAttribute('stroke-linecap', s.strokeLinecap); }
      if (s.opacity !== '1') e.setAttribute('opacity', s.opacity);
    });
    let [x, y, w, h] = (svg.getAttribute('viewBox') || `0 0 ${r.width} ${r.height}`).split(/[\s,]+/).map(Number); const corta = /slice/.test(svg.getAttribute('preserveAspectRatio')); const p = r.width / r.height;
    if ((w / h > p) === corta) { const n = h * p; x += (w - n) / 2; w = n; } else { const n = w / p; y += (h - n) / 2; h = n; }
    ['width', 'height', 'preserveAspectRatio'].forEach((a) => copia.removeAttribute(a)); copia.setAttribute('viewBox', [x, y, w, h].map((v) => +v.toFixed(2)).join(' ')); copia.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    return copia.outerHTML;
  };
  const casa = new URL(document.querySelector('link[href$="assets/css/base.css"]').href.replace('assets/css/base.css', '')).pathname; const dados = [];
  const marca = (e, d) => { const n = e.dataset.n ?? dados.length; if (e.dataset.n === undefined) { e.dataset.n = n; dados.push({}); } Object.assign(dados[n], d); };
  document.querySelectorAll('svg').forEach((e) => {
    if (!e.checkVisibility() || e.parentElement.closest('svg')) return; const u = e.children.length === 1 && e.firstElementChild.tagName === 'use' && e.firstElementChild.getAttribute('href');
    if (u) marca(e, { icone: u.slice(3) }); else if (e.querySelector('text')) marca(e, { foto: true }); else marca(e, { svg: desenho(e) });
  });
  const solta = (e) => { const c = document.createElement('canvas'); c.width = e.naturalWidth; c.height = e.naturalHeight; c.getContext('2d').drawImage(e, 0, 0); return c.toDataURL('image/webp', 0.9); }; // a foto enviada é um blob:, que morre com a aba
  document.querySelectorAll('iframe').forEach((e) => { if (e.checkVisibility()) marca(e, { foto: true }); });
  document.querySelectorAll('img').forEach((e) => { if (!e.naturalWidth || !e.checkVisibility()) return; const u = new URL(e.currentSrc || e.src); marca(e, { img: u.protocol === 'file:' ? decodeURIComponent(u.pathname).replace(decodeURIComponent(casa), '') : u.protocol === 'blob:' ? solta(e) : u.href, nw: e.naturalWidth, nh: e.naturalHeight }); });
  document.querySelectorAll('a[href]').forEach((e) => {
    if (/^https?:/.test(e.protocol)) { marca(e, { vai: e.href }); return; } if (e.protocol !== 'file:' || !e.pathname.startsWith(casa)) return;
    if (e.pathname !== location.pathname) { marca(e, { vai: e.pathname.replace(casa, '') }); return; }
    const alvo = document.getElementById(e.hash.slice(1)); if (alvo?.checkVisibility() && !alvo.contains(e)) { marca(e, { vai: e.hash }); marca(alvo, { ancora: e.hash }); } // na mesma página, o clique rola até a seção; o Figma recusa a seção em que o link já está
  });
  document.querySelectorAll('form[data-destino]').forEach((f) => [...f.elements].forEach((e) => { if (e.type === 'submit') marca(e, { vai: new URL(f.dataset.destino, location).pathname.replace(casa, '') }); }));
  Object.entries(links).forEach(([s, v]) => document.querySelectorAll(s).forEach((e) => { const alvo = e.matches('input, select') ? e.closest('label') || e : e; marca(alvo, { vai: v }); }));
  if (volta) document.querySelectorAll('[data-fecha], [data-bs-dismiss], [data-limpa], .offcanvas-backdrop').forEach((e) => marca(e, { vai: volta }));
  const menu = document.querySelector('.offcanvas.show, .offcanvas-lg.show'); if (menu) document.querySelectorAll('[data-n]').forEach((e) => { if (!menu.contains(e) && !e.matches('.offcanvas-backdrop')) delete dados[e.dataset.n].vai; }); // com o menu aberto, o que está atrás não responde
  document.querySelectorAll(':disabled[data-n]').forEach((e) => { delete dados[e.dataset.n].vai; });
  document.querySelectorAll('input').forEach((e) => { if (/checkbox|radio/.test(e.type) && getComputedStyle(e).appearance !== 'none') marca(e, { caixa: e.type, marcada: e.checked, apagada: e.disabled }); });
  // o Chrome não conta o que está escrito dentro de um campo: aqui sai o valor, ou o texto de exemplo, já quebrado em linhas
  const quebra = (t, s, largura, wordBreak) => {
    const m = document.createElement('div'); Object.assign(m.style, { position: 'fixed', left: '-9999px', width: `${largura}px`, font: s.font, whiteSpace: 'pre-wrap', overflowWrap: 'break-word', wordBreak }); m.textContent = t; document.body.append(m);
    const r = document.createRange(); const linhas = ['']; let topo = null; [...t].forEach((c, i) => { r.setStart(m.firstChild, i); r.setEnd(m.firstChild, i + 1); const q = r.getBoundingClientRect(); if (topo !== null && q.top > topo + 3) linhas.push(''); topo = q.top; if (c !== '\n') linhas[linhas.length - 1] += c; }); m.remove(); return linhas;
  };
  document.querySelectorAll('input, select, textarea').forEach((e) => {
    const s = getComputedStyle(e); if (/checkbox|radio|file|hidden/.test(e.type) || !e.checkVisibility() || s.opacity === '0') return; const num = (q) => parseFloat(s[q]) || 0;
    const t = e.tagName === 'SELECT' ? e.selectedOptions[0]?.textContent.trim() : e.type === 'date' ? e.value.split('-').reverse().join('/') || 'dd/mm/aaaa' : e.type === 'time' ? e.value || '--:--' : e.type === 'password' ? '•'.repeat(e.value.length) || e.placeholder : e.value || e.placeholder; if (!t) return;
    const r = e.getBoundingClientRect(); const x = num('borderLeftWidth') + num('paddingLeft'); const larga = r.width - x - num('borderRightWidth') - num('paddingRight'); const l = num('lineHeight') || num('fontSize') * 1.3; const solto = e.tagName === 'TEXTAREA'; const y = solto ? num('borderTopWidth') + num('paddingTop') : (r.height - l) / 2;
    marca(e, { campo: { x, y, larga, l, linhas: solto ? quebra(t, s, larga).slice(0, Math.max(1, Math.ceil((r.height - 2 * y) / l))) : quebra(t, s, larga + 2, 'break-all').slice(0, 1), cor: e.value || e.tagName === 'SELECT' || /date|time/.test(e.type) ? s.color : getComputedStyle(e, '::placeholder').color, icone: { date: 'calendar3', time: 'clock' }[e.type], tinta: s.color } });
  });
  document.querySelectorAll('.guia__bloco').forEach((b) => {
    const palco = b.querySelector('.guia__palco'); if (!palco) return; const titulo = b.querySelector('h3').textContent.trim(); const grupo = `${b.closest('section').querySelector('h2').textContent.trim()}/${titulo}`;
    const peca = (e, prop, nome) => marca(e, { peca: [grupo, prop && `${prop}=${nome.trim().replace(/[,=].*/, '')}`], ...(/fundo-/.test(palco.className) && { fundo: getComputedStyle(palco).backgroundColor }) });
    palco.querySelectorAll('.guia__estados > *').forEach((e) => peca(e.firstElementChild, 'Estado', e.querySelector('.guia__nome').textContent));
    const [s, prop, nomes] = variantes[titulo] ?? []; if (s) palco.querySelectorAll(s).forEach((e, i) => peca(e, prop, nomes?.[i] ?? e.textContent));
  });
  molduras.forEach(([s, grupo, tela]) => { const e = document.querySelector(s); if (e?.checkVisibility()) marca(e, { peca: [grupo, `Tela=${tela}`] }); });
  document.querySelectorAll('dialog, [popover]').forEach((e) => { if (e.matches(':modal, :popover-open')) marca(e, { modal: true }); });
  return { dados, modal: [...document.querySelectorAll('dialog[open]')].some((d) => d.matches(':modal')) };
};

// ------------------------------------------------------------------ conversão: do retrato do Chrome para uma árvore de camadas
const PROPS = ['display', 'visibility', 'opacity', 'position', 'z-index', 'overflow-x', 'overflow-y', 'clip-path', 'color', 'background-color', 'background-image', 'background-size', 'background-position-x', 'background-position-y', 'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width', 'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style', 'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color', 'border-top-left-radius', 'box-shadow', 'outline-width', 'outline-style', 'outline-color', 'outline-offset', 'font-family', 'font-size', 'font-weight', 'line-height', 'text-align', 'text-transform', 'text-decoration-line', 'text-decoration-color', 'object-fit', 'object-position', 'transform', 'accent-color'];
const cor = (s) => {
  const m = s && s !== 'transparent' && s.match(/^(rgba?|color)\((?:srgb )?([^)]+)\)/); if (!m) return null;
  const v = m[2].split(/[\s,/]+/).map(Number); const a = v[3] ?? 1; if (!a) return null;
  return `#${[...v.slice(0, 3).map((c) => (m[1] === 'color' ? c * 255 : c)), ...(a < 1 ? [a * 255] : [])].map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;
};
const sublinhado = (s) => /underline/.test(s['text-decoration-line']) && !!cor(s['text-decoration-color']);
const separa = (s) => { const r = ['']; let n = 0; for (const c of s) { if (c === '(') n += 1; if (c === ')') n -= 1; if (c === ',' && !n) r.push(''); else r[r.length - 1] += c; } return r.map((q) => q.trim()); }; // só as vírgulas de fora dos parênteses
const pinta = (c) => (c.length > 7 ? `"${c.slice(0, 7)}" stroke-opacity="${n2(parseInt(c.slice(7), 16) / 255)}"` : `"${c}"`);
const folha = (w, h, dentro) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n2(w)} ${n2(h)}">${dentro}</svg>`;
const MARCOS = new Set(['HEADER', 'NAV', 'MAIN', 'SECTION', 'ARTICLE', 'ASIDE', 'FOOTER', 'FORM', 'DIALOG', 'TABLE']);

const svgs = new Map(); const guarda = (s) => { const limpo = s.trim().replace(/^<svg[^>]*>/, (m) => m.replace(/\s(width|height)=["'][^"']*["']/g, '')); if (!svgs.has(limpo)) svgs.set(limpo, svgs.size); return svgs.get(limpo); };
const fotos = new Map(); const usaFoto = (nome, w, h) => { const f = fotos.get(nome) ?? { n: fotos.size, w: 0, h: 0 }; fotos.set(nome, { ...f, w: Math.max(f.w, w), h: Math.max(f.h, h) }); return f.n; };

const pecas = []; // os componentes, tirados do guia de estilo e das molduras de cada área
const converte = (retrato, dados, L, altura) => {
  const { documents: [{ nodes: N, layout: Y, textBoxes: B }], strings: T } = retrato;
  const filhos = N.parentIndex.map(() => []); const pseudo = new Map(N.pseudoType.index.map((i, k) => [i, T[N.pseudoType.value[k]]]));
  N.parentIndex.forEach((p, i) => { if (p >= 0) filhos[p].push(i); });
  const vez = (i) => ({ before: -1, after: 1 })[pseudo.get(i)] ?? 0; filhos.forEach((l) => l.sort((a, b) => vez(a) - vez(b)));
  const lugar = N.parentIndex.map(() => []); Y.nodeIndex.forEach((n, k) => lugar[n].push(k));
  const linhasDe = new Map(); B.layoutIndex.forEach((k, b) => { if (!linhasDe.has(k)) linhasDe.set(k, []); linhasDe.get(k).push(b); });
  const atributo = (i, nome) => { const a = N.attributes[i] ?? []; for (let k = 0; k < a.length; k += 2) if (T[a[k]] === nome) return T[a[k + 1]]; return undefined; };
  const estilos = new Map(); const E = (k) => { if (!estilos.has(k)) estilos.set(k, Object.fromEntries(PROPS.map((p, i) => [p, T[Y.styles[k][i]]]))); return estilos.get(k); };
  const px = (s) => parseFloat(s) || 0;
  const pedacos = (k, s, risco) => (linhasDe.get(k) ?? []).map((b) => ({ b: B.bounds[b], t: T[Y.text[k]].substr(B.start[b], B.length[b]), s, risco }));

  // ---------------------------------------------- fundo, borda, sombra e contorno de uma caixa: devolve [propriedades, camadas de baixo, camadas de cima]
  const caixa = (s, w, h) => {
    const p = {}; const baixo = []; const cima = []; const f = cor(s['background-color']); if (f) p.f = f;
    const raio = Math.min(s['border-top-left-radius'].endsWith('%') ? Math.min(w, h) * (px(s['border-top-left-radius']) / 100) : px(s['border-top-left-radius']), w / 2, h / 2); if (raio) p.r = n2(raio);
    const lados = ['top', 'right', 'bottom', 'left'].map((l) => ({ w: s[`border-${l}-style`] === 'none' ? 0 : px(s[`border-${l}-width`]), c: cor(s[`border-${l}-color`]), d: s[`border-${l}-style`] === 'dashed' }));
    const vivos = lados.filter((l) => l.w && l.c); const igual = vivos.length === 4 && vivos.every((l) => l.w === vivos[0].w && l.c === vivos[0].c);
    if (igual) p.b = [vivos[0].c, vivos[0].w, ...(vivos[0].d ? [1] : [])];
    const camadas = s['background-image'] === 'none' ? [] : separa(s['background-image']); const lista = (nome, i) => { const v = separa(s[nome]); return v[i % v.length]; };
    camadas.map((g, i) => [g, i]).reverse().forEach(([g, i]) => {
      if (g === 'none') return;
      const mede = (v, total, natural) => (v === undefined || v === 'auto' ? natural : v.endsWith('%') ? (total * parseFloat(v)) / 100 : px(v)); const [tw, th] = lista('background-size', i).split(' ');
      const url = g.match(/^url\("data:image\/svg\+xml[^,]*,(.*)"\)$/s); let iw = w; let ih = h; let d = '';
      if (url) { d = decodeURIComponent(url[1].replaceAll('\\"', '"')); const [, , vw, vh] = (d.match(/viewBox=["']([^"']+)/)?.[1] ?? '0 0 16 16').split(' ').map(Number); iw = px(d.match(/ width=["'](\d+)/)?.[1]) || vw; ih = px(d.match(/ height=["'](\d+)/)?.[1]) || vh; }
      if (tw === 'cover' || tw === 'contain') return; const bw = mede(tw, w, iw); const bh = mede(th, h, tw !== 'auto' && url ? (bw * ih) / iw : ih); if (bw < 0.5 || bh < 0.5) return;
      const ponto = (v, sobra) => (v.endsWith('%') ? (sobra * parseFloat(v)) / 100 : v.startsWith('calc') ? (sobra * px(v.match(/([\d.]+)%/)?.[1])) / 100 + px(v.match(/[-+] ?[\d.]+px/)?.[0].replace(' ', '')) : px(v));
      const x = n2(ponto(lista('background-position-x', i), w - bw)); const y = n2(ponto(lista('background-position-y', i), h - bh)); const poe = (n, svg) => baixo.push({ n, x, y, w: n2(bw), h: n2(bh), g: guarda(svg) });
      if (url) { poe('ícone', d); return; }
      const cores = g.match(/rgba?\([^)]+\)|color\([^)]+\)/g); const angulo = px(g.match(/(-?[\d.]+)deg/)?.[1] ?? '180'); const comprida = Math.abs(w * Math.sin((angulo * Math.PI) / 180)) + Math.abs(h * Math.cos((angulo * Math.PI) / 180)); const passos = [...g.replace(/(rgba?|color)\([^)]+\)/g, '').matchAll(/(-?[\d.]+)(px|%)/g)].map(([, v, u]) => (u === '%' ? (v * comprida) / 100 : +v));
      if (/^linear-gradient\(to [a-z]+ [a-z]+/.test(g)) { if (/top/.test(g)) poe('X', folha(w, h, `<path d="M0 0L${n2(w)} ${n2(h)}M${n2(w)} 0L0 ${n2(h)}" fill="none" stroke=${pinta(cores.map(cor).find(Boolean))} stroke-width="1.2"/>`)); return; }
      if (g.startsWith('repeating')) { // listras: o fundo é a segunda cor, e as linhas, a primeira
        const [a, b] = [cores[0], cores.at(-1)].map(cor); const largura = passos.find((v) => v > 0); const passo = Math.max(...passos); let d1 = ''; if (b && b !== a) p.f = b.length === 7 ? b : p.f;
        if (angulo === 90) for (let q = largura / 2; q < w; q += passo) d1 += `M${n2(q)} 0V${n2(h)}`; else for (let q = (largura / 2) * Math.SQRT2; q < w + h; q += passo * Math.SQRT2) d1 += `M${n2(q + 9)} -9L${n2(q - h - 9)} ${n2(h + 9)}`;
        if (a) poe('listras', folha(w, h, `<path d="${d1}" fill="none" stroke=${pinta(a)} stroke-width="${largura}"/>`)); return;
      }
      const tons = [...new Set(cores.map(cor))]; if (tons.length === 1) { if (tons[0]) baixo.push({ n: 'traço', x, y, w: n2(bw), h: n2(bh), f: tons[0] }); return; }
      const t = (angulo * Math.PI) / 180; const [dx, dy] = [Math.sin(t), -Math.cos(t)]; const corte = (parseFloat(g.match(/([\d.]+)%/)[1]) / 100 - 0.5) * (Math.abs(w * dx) + Math.abs(h * dy)); const em = (q) => n2(w / 2 + (corte - (q - h / 2) * dy) / dx);
      poe('segundo tom', folha(w, h, `<path d="M${em(0)} 0H${n2(w)}V${n2(h)}H${em(h)}Z" fill=${pinta(tons[1])}/>`));
    });
    if (s['box-shadow'] !== 'none') separa(s['box-shadow']).reverse().forEach((q) => {
      const c = cor(q.match(/(rgba?|color)\([^)]+\)/)[0]); const [x, y, borrado, abre] = q.replace(/(rgba?|color)\([^)]+\)/, '').match(/-?[\d.]+px/g).map(px); if (!c) return;
      if (borrado) p.s = [c, x, y, borrado];
      else if (!q.includes('inset')) baixo.unshift({ n: 'anel', x: -abre, y: -abre, w: n2(w + 2 * abre), h: n2(h + 2 * abre), b: [c, abre] });
      else if (abre && !igual) p.b = [c, abre];
      else { const [ct, cd, cb, ce] = lados.map((l) => (l.c ? l.w : 0)); const [lw, lh] = [w - ce - cd, h - ct - cb]; if (abre) cima.push({ n: 'anel', x: ce, y: ct, w: n2(lw), h: n2(lh), b: [c, abre] }); else baixo.push({ n: 'faixa', x: n2(x < 0 ? w - cd + x : ce), y: n2(y < 0 ? h - cb + y : ct), w: n2(x ? Math.abs(x) : lw), h: n2(y ? Math.abs(y) : lh), f: c }); }
    });
    if (!igual) lados.forEach((l, i) => { if (!l.w || !l.c) return; const deitado = i % 2 === 0; const c = { n: 'borda', x: i === 1 ? n2(w - l.w) : 0, y: i === 2 ? n2(h - l.w) : 0, w: n2(deitado ? w : l.w), h: n2(deitado ? l.w : h), f: l.c }; baixo.push(c); });
    const o = s['outline-style'] !== 'none' && px(s['outline-width']); const oc = cor(s['outline-color']);
    if (o && oc) { const fora = px(s['outline-offset']) + o; if (fora <= 0.01 && !p.b && o < 2) p.b = [oc, o]; else cima.push({ n: 'contorno', x: n2(-fora), y: n2(-fora), w: n2(w + 2 * fora), h: n2(h + 2 * fora), b: [oc, o] }); }
    return [p, baixo, cima];
  };

  // ---------------------------------------------- texto corrido: junta os pedaços em linhas e as linhas em blocos
  const escreve = (partes, s, x0, y0) => {
    const linhas = [];
    partes.forEach((c) => {
      const [x, y, w, h] = c.b; const u = linhas.at(-1); const meio = y + h / 2;
      if (u && Math.abs(meio - u.meio) < Math.max(h, u.h) * 0.5 && x >= u.fim - 3) { u.p.push(c); u.fim = Math.max(u.fim, x + w); if (h > u.h) { u.h = h; u.meio = meio; } } else linhas.push({ meio, h, ini: x, fim: x + w, p: [c] });
    });
    const cheias = linhas.filter((l) => l.p.some((c) => c.t.trim())); if (!cheias.length) return [];
    const barra = cheias[0].p[0].s; // no wireframe o texto corrido é transparente e riscado: vira barra
    if (!cor(barra.color)) { const c = partes[0].risco; return c ? cheias.map((l) => ({ n: 'texto', x: n2(l.ini - x0), y: n2(l.meio - px(barra['font-size']) * 0.27 - y0), w: n2(l.fim - l.ini), h: n2(px(barra['font-size']) * 0.6), f: c })) : []; }
    const lado = /center/.test(s['text-align']) ? 'C' : /right|end/.test(s['text-align']) ? 'R' : 'L'; const alto = (l) => Math.max(...l.p.map((c) => (c.s['line-height'] === 'normal' ? c.b[3] : px(c.s['line-height'])))); const ponto = (l) => ({ L: l.ini, C: (l.ini + l.fim) / 2, R: l.fim })[lado];
    const blocos = []; cheias.forEach((l) => { const b = blocos.at(-1); const u = b?.at(-1); if (u && Math.abs(ponto(l) - ponto(u)) < 2.5 && Math.abs(alto(l) - alto(u)) < 0.5 && Math.abs(l.meio - u.meio - alto(l)) < 1.5) b.push(l); else blocos.push([l]); });
    return blocos.map((b) => {
      const e = []; let t = '';
      b.forEach((l, i) => {
        if (i) { t += '\u2028'; e.at(-1)[0] += 1; }
        l.p.forEach((c, j) => { let q = c.t.replace(/[\n\t]/g, ' '); if (j === l.p.length - 1) q = q.trimEnd(); if (!j) q = q.trimStart(); if (!q) return; if (c.s['text-transform'] === 'uppercase') q = q.toUpperCase(); const m = [c.s['font-family'].match(/Barlow Condensed|Palanquin/)?.[0] ?? 'Inconsolata', +c.s['font-weight'], px(c.s['font-size']), cor(c.s.color), c.sub || sublinhado(c.s) ? 1 : 0]; t += q; const u = e.at(-1); if (u && m.every((v, k) => u[k + 1] === v)) u[0] += q.length; else e.push([q.length, ...m]); });
      });
      const alt = alto(b[0]); const x = Math.min(...b.map((l) => l.ini)); const fim = Math.max(...b.map((l) => l.fim));
      return { n: t.slice(0, 40).replaceAll('\u2028', ' '), t, e, x: n2(x - x0), y: n2(b[0].meio - alt / 2 - y0), w: n2(fim - x), h: n2(alt * b.length), l: n2(alt), ...(lado !== 'L' && { a: lado }) };
    });
  };

  // ---------------------------------------------- árvore
  const janela = []; // a janela e o menu abertos saem do lugar deles e vão para cima de tudo
  const visita = (i, ox, oy, risco, sub) => {
    const saida = camada(i, ox, oy, risco, sub); const { peca, fundo, modal } = dados[atributo(i, 'data-n')] ?? {}; if (modal) { janela.push(...saida.map(({ no }) => ({ ...no, x: n2(no.x + ox), y: n2(no.y + oy) }))); return []; } if (!peca || !saida.length) return saida;
    const [x, y, w, h] = Y.bounds[lugar[i][0]]; pecas.push({ grupo: peca[0], variante: peca[1], no: { w: n2(w), h: n2(h), ...(fundo && { f: cor(fundo) }), k: saida.map(({ no }) => ({ ...no, x: n2(no.x + ox - x), y: n2(no.y + oy - y) })) } }); return saida;
  };
  const camada = (i, ox, oy, risco, herdado) => {
    const [k, ...dentro] = lugar[i]; if (k === undefined) return filhos[i].flatMap((c) => (N.nodeType[c] === 1 || N.nodeType[c] === 11 ? visita(c, ox, oy, risco, herdado) : []));
    const s = E(k); const [x, y, w, h] = Y.bounds[k]; const rolagem = s['overflow-x'] !== 'visible' || s['overflow-y'] !== 'visible';
    if (y + h < 0 || s.opacity === '0' || s['clip-path'] === 'inset(50%)' || (w <= 1.01 && h <= 1.01 && rolagem) || (rolagem && (w < 1 || h < 1))) return [];
    const some = s.visibility !== 'visible'; const d = dados[atributo(i, 'data-n')] ?? {}; const tag = T[N.nodeName[i]]; const classe = (atributo(i, 'class') ?? '').split(' ')[0]; const ps = pseudo.get(i);
    const nome = ps ? `::${ps}` : classe || tag.toLowerCase(); const z = +s['z-index'] < 0 ? -1 : Y.paintOrders[k]; const base = { n: nome, x: n2(x - ox), y: n2(y - oy), w: n2(w), h: n2(h) };
    if (d.vai) base.v = d.vai; if (d.ancora) base.j = d.ancora; if (+s.opacity < 1) base.o = n2(+s.opacity);
    const pronto = (no) => [{ z, no }];
    if (!some && d.icone) return pronto({ ...base, n: d.icone, ic: d.icone, c: cor(s.color) });
    if (!some && d.svg) return pronto({ ...base, g: guarda(d.svg) });
    if (!some && d.foto) return pronto({ ...base, i: usaFoto(d.foto, w, h) });
    if (some && (d.icone || d.svg || d.foto)) return [];
    const giro = s.transform.match(/^matrix\(([^)]+)\)/)?.[1].split(',').map(Number); if (ps && giro && Math.abs(giro[1]) > 0.1) return pronto({ ...base, n: 'chevron-down', ic: giro[1] > 0 ? 'chevron-down' : 'chevron-up', c: cor(s.color) }); // a seta das sanfonas é uma caixa girada
    const [p, baixo, cima] = some || w < 0.5 || h < 0.5 ? [{}, [], []] : caixa(s, w, h);
    if (d.caixa && !some) {
      const acento = cor(s['accent-color']) ?? '#1e4fa8'; const redondo = d.caixa === 'radio'; const lado = Math.min(w, h); const [papel, traco] = d.apagada ? ['#f8f8f8', '#d1d1d1'] : ['#fff', '#767676']; const g = d.marcada ? (redondo ? `<circle cx="8" cy="8" r="7.3" fill="#fff" stroke="${acento}" stroke-width="1.4"/><circle cx="8" cy="8" r="4.4" fill="${acento}"/>` : `<rect width="16" height="16" rx="2" fill="${acento}"/><path d="M3.6 8.3l3 3 5.8-6.2" fill="none" stroke="#fff" stroke-width="2.2"/>`) : (redondo ? `<circle cx="8" cy="8" r="7.3" fill="${papel}" stroke="${traco}" stroke-width="1.2"/>` : `<rect x=".6" y=".6" width="14.8" height="14.8" rx="2" fill="${papel}" stroke="${traco}" stroke-width="1.2"/>`);
      const sinal = { ...base, w: n2(lado), h: n2(lado), n: d.caixa, g: guarda(folha(16, 16, g)) }; const voltas = [...baixo, ...cima].filter((c) => /anel|contorno/.test(c.n)).map((c) => ({ ...c, ...(redondo && { r: n2(c.w / 2) }) })); return pronto(voltas.length ? { ...base, k: [...voltas, { ...sinal, x: 0, y: 0 }] } : sinal);
    }
    if (tag === 'IMG') {
      if (some) return [];
      const xis = baixo.filter((c) => c.n === 'X'); if (xis.length) return pronto({ ...base, n: 'foto', ...p, k: xis });
      if (!d.img) return [];
      if (/\.svg$/.test(d.img)) return pronto({ ...base, n: d.img.split('/').pop().replace('.svg', ''), g: guarda(readFileSync(join(SITE, d.img), 'utf8').replace(/<\?xml[^>]*>\s*/, '')) });
      const [px1, py1] = s['object-position'].split(' ').map((v) => parseFloat(v) / 100); const f = s['object-fit']; if (!d.nw) return [];
      const r = f === 'cover' ? Math.max(w / d.nw, h / d.nh) : f === 'contain' ? Math.min(w / d.nw, h / d.nh) : 0; const foto = { ...base, ...p, n: d.img.startsWith('data:') ? 'foto enviada' : d.img.split('/').pop().replace(/\.\w+$/, ''), i: usaFoto(d.img, r ? d.nw * r : w, r ? d.nh * r : h) };
      if (f === 'cover') { const fx = w / (d.nw * r); const fy = h / (d.nh * r); if (fx < 0.999 || fy < 0.999) foto.q = [fx, fy, (1 - fx) * px1, (1 - fy) * py1].map((v) => Math.round(v * 1e4) / 1e4); } else if (f === 'contain') { foto.w = n2(d.nw * r); foto.h = n2(d.nh * r); foto.x = n2(base.x + (w - foto.w) * px1); foto.y = n2(base.y + (h - foto.h) * py1); }
      return pronto(foto);
    }
    // um elemento sem nada de seu não vira camada: os filhos sobem para o pai
    const recorta = rolagem && (filhos[i].length > 0) && !/^(INPUT|SELECT|TEXTAREA)$/.test(tag); const visual = p.f || p.b || p.s || baixo.length || cima.length;
    const mantem = !some && (visual || base.o || recorta || d.vai || d.ancora || MARCOS.has(tag)); const [X, Q] = mantem ? [x, y] : [ox, oy];
    const kids = [...baixo.map((no) => ({ z: -2, no: mantem ? no : { ...no, x: n2(no.x + x - ox), y: n2(no.y + y - oy) } }))]; let corrida = [];
    const meuRisco = /line-through/.test(s['text-decoration-line']) ? cor(s['text-decoration-color']) : risco;
    const solta = () => { if (corrida.length) escreve(corrida, s, X, Q).forEach((no) => kids.push({ z: Y.paintOrders[k], no })); corrida = []; };
    if (ps && !some) corrida.push(...dentro.flatMap((q) => (Y.text[q] >= 0 ? pedacos(q, s, meuRisco) : [])));
    const anda = (j, st, sub) => filhos[j].forEach((c) => {
      const tipo = N.nodeType[c]; const [ck] = lugar[c];
      if (tipo === 3) { if (st.visibility === 'visible') lugar[c].forEach((q) => pedacos(q, st, meuRisco).forEach((q1) => corrida.push({ ...q1, sub }))); return; }
      if (tipo !== 1 && tipo !== 11) return; if (ck === undefined) { anda(c, st, sub); return; }
      const cs = E(ck); const dc = dados[atributo(c, 'data-n')] ?? {};
      if (cs.display !== 'inline' || dc.img || dc.svg || dc.icone || dc.foto || dc.caixa) { solta(); kids.push(...visita(c, X, Q, meuRisco, sub || sublinhado(st))); return; }
      const [cx, cy, cw, ch] = Y.bounds[ck]; const [cp, cb] = cw > 0.5 && ch > 0.5 && cs.visibility === 'visible' ? caixa(cs, cw, ch) : [{}, []]; const lugarDele = { x: n2(cx - X), y: n2(cy - Q), w: n2(cw), h: n2(ch) };
      if (cp.f || cp.b) kids.push({ z: Y.paintOrders[ck], no: { n: (atributo(c, 'class') ?? T[N.nodeName[c]].toLowerCase()).split(' ')[0], ...lugarDele, ...cp } });
      cb.forEach((no) => kids.push({ z: Y.paintOrders[ck], no: { ...no, x: n2(no.x + lugarDele.x), y: n2(no.y + lugarDele.y) } }));
      if (dc.vai && cw) kids.push({ z: 1e6, no: { n: 'link', ...lugarDele, v: dc.vai } });
      if (pseudo.has(c)) corrida.push(...lugar[c].slice(1).flatMap((q) => (Y.text[q] >= 0 ? pedacos(q, cs, meuRisco) : [])));
      anda(c, cs, sub || sublinhado(cs));
    });
    anda(i, s, !!herdado && !/^inline-/.test(s.display) && !/absolute|fixed/.test(s.position)); solta();
    // link que cobre o cartão inteiro: o pseudo-elemento vazio e absoluto de um <a>
    if (ps && !visual && !kids.length) { const pai = dados[atributo(N.parentIndex[i], 'data-n')]; return pai?.vai && s.position === 'absolute' && w > 20 && h > 20 ? [{ z: 1e6, no: { ...base, n: 'link', v: pai.vai } }] : []; }
    if (d.campo && !some) {
      const { campo } = d; const [fam, peso, tam] = [s['font-family'].match(/Barlow Condensed|Palanquin/)?.[0] ?? 'Palanquin', +s['font-weight'], px(s['font-size'])]; const t = campo.linhas.join('\u2028');
      if (cor(campo.cor)) kids.push({ z: 1e6, no: { n: 'valor', t, e: [[t.length, fam, peso, tam, cor(campo.cor), 0]], x: n2(campo.x + x - X), y: n2(campo.y + y - Q), w: n2(campo.larga), h: n2(campo.l * campo.linhas.length), l: n2(campo.l) } });
      if (campo.icone) kids.push({ z: 1e6, no: { n: campo.icone, ic: campo.icone, c: cor(campo.tinta), x: n2(x + w - X - 30), y: n2(y + h / 2 - 8 - Q), w: 16, h: 16 } });
    }
    kids.sort((a, b) => a.z - b.z); if (!mantem) return kids;
    const dentroDe = (a, b) => a !== b && a.v === b.v && b.n === 'link' && a.x >= b.x - 1 && a.y >= b.y - 1 && a.x + a.w <= b.x + b.w + 1 && a.y + a.h <= b.y + b.h + 1; const links = kids.map((q) => q.no).filter((q) => q.n === 'link');
    const nos = [...kids.map((q) => q.no).filter((q) => q.n !== 'link' || !links.some((o) => dentroDe(q, o))), ...cima]; // dois links para o mesmo lugar, um dentro do outro: fica o maior
    if (!visual && !base.o && !base.v && !base.j && !recorta) { if (!nos.length) return []; if (nos.length === 1) return pronto({ ...nos[0], x: n2(nos[0].x + base.x), y: n2(nos[0].y + base.y) }); }
    if (recorta) { base.c = 1; const larga = Math.max(0, ...nos.map((q) => q.x + q.w)); if (/auto|scroll/.test(s['overflow-x']) && larga > w + 2) base.rola = 1; }
    return pronto({ ...base, ...p, ...(nos.length && { k: nos }) });
  };
  const corpo = T.indexOf('BODY'); const raiz = N.nodeName.indexOf(corpo); const f = cor(E(lugar[raiz][0])['background-color']) ?? '#ffffff';
  const k = visita(raiz, 0, 0, null).map((q) => q.no); const so = k.length === 1 && k[0].n === 'body' ? k[0].k : k;
  return { w: L, h: altura, f, k: so.filter((q) => q.y < altura && q.x < L && q.y + q.h > 0), janela };
};
const semClique = (no) => { delete no.v; no.k?.forEach(semClique); };

// ------------------------------------------------------------------ percorre o roteiro
const tarefas = PAGINAS.flatMap((p) => p.fluxos.flatMap((f) => f.telas.flatMap((t) => [1440, 375].filter((l) => !t.so || t.so === l).map((l) => ({ p, t, l }))))).filter(({ t }) => !filtro || new RegExp(filtro).test(chave(t)));
const quadros = new Map(); const inicio = Date.now(); let feitas = 0;
await emFila(tarefas, 6, async ({ p, t, l }) => {
  const cel = l === 375; const alto = cel ? 812 : 900; const aba = await abre(`${l}x${alto}`, true);
  try {
    await aba.vai(`${t.arquivo}?${p.wireframe ? 'wireframe' : 'final'}`);
    if (t.arquivos) { const [em, ...nomes] = t.arquivos; const { root } = await aba.S('DOM.getDocument'); const { nodeId } = await aba.S('DOM.querySelector', { nodeId: root.nodeId, selector: em }); await aba.S('DOM.setFileInputFiles', { nodeId, files: nomes.map((n) => join(SITE, n)) }); await pausa(300); }
    const passos = [typeof t.passos === 'function' ? t.passos(cel) : t.passos ?? []].flat(); // entre um passo e outro a página pode ter mudado
    for (const [i, passo] of passos.entries()) { if (i) { await pausa(700); await aba.pronta(); } if (passo) await aba.roda(`(async () => { ${AJUDA} ${passo} })()`); }
    const base = t.estado ? t.fecha ?? t.arquivo : ''; const estados = p.fluxos.flatMap((f) => f.telas).filter((o) => o.estado && o.gatilho && (o.arquivo === t.arquivo || (o.em?.(cel) || /^$/).test(t.arquivo)) && o !== t);
    const links = { ...Object.fromEntries(estados.map((o) => [typeof o.gatilho === 'function' ? o.gatilho(cel) : o.gatilho, chave(o)])), ...t.liga };
    if (!cel && /^(admin|conta\/senha-admin)/.test(t.arquivo) && !t.janela && !(await aba.roda("[...document.querySelectorAll('dialog[open]')].some((d) => d.matches(':modal'))"))) { const h = await aba.roda('document.documentElement.scrollHeight'); if (h > alto) { await aba.S('Emulation.setDeviceMetricsOverride', { width: l, height: h, deviceScaleFactor: 1, mobile: false }); await pausa(150); } } // no painel a barra lateral vai até o fim do quadro
    const { dados, modal } = await aba.roda(`(${prepara})(${JSON.stringify({ atalhos: t.atalhos, links, volta: base, molduras: (p.wireframe ? [] : PECAS[chave(t)] ?? []).map(([s, grupo, pc, tel]) => [s, grupo, cel ? tel : pc]).filter((m) => m[2]), variantes: VARIANTES })})`);
    if (t.arquivo === 'design-system.html') dados.forEach((d) => { if (cel) delete d.peca; if (d.vai && !/^(https?:|#)/.test(d.vai)) delete d.vai; }); // os componentes saem do guia em 1440, e os links dele iriam para outra página do Figma, o que o protótipo não faz
    if (p.wireframe) dados.forEach((d) => { if (MODELO[d.vai]) d.vai = MODELO[d.vai]; });
    for (const [n, d] of dados.entries()) if (d.foto === true) { // desenho com letras dentro (o mapa) e telas dentro do guia: vão como foto
      const r = await aba.roda(`(() => { const e = document.querySelector('[data-n="${n}"]'); e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return [r.x + scrollX, r.y + scrollY, r.width, r.height]; })()`); d.foto = `${chave(t)}-${l}-${n}`;
      if (!p.wireframe) { await pausa(120); const q = await aba.S('Page.captureScreenshot', { format: 'png', clip: { x: r[0], y: r[1], width: r[2], height: r[3], scale: 1.5 } }); usaFoto(d.foto, r[2], r[3]); fotos.get(d.foto).pronta = q.data; }
    }
    if (dados.some((d) => d.foto)) { await aba.roda("scrollTo({ top: 0, behavior: 'instant' })"); await pausa(400); } // o índice do guia muda com a rolagem
    const retrato = await aba.S('DOMSnapshot.captureSnapshot', { computedStyles: PROPS, includePaintOrder: true }); if (!retrato.documents) throw new Error(JSON.stringify(retrato).slice(0, 200));
    const altura = Math.ceil(await aba.roda('document.documentElement.getBoundingClientRect().height'));
    const quadro = converte(retrato, dados, l, t.janela || modal ? alto : Math.max(altura, alto));
    if (modal) { quadro.k.forEach(semClique); quadro.k.push({ n: 'fundo da janela', x: 0, y: 0, w: l, h: alto, f: p.wireframe ? '#00000066' : '#0e1b33b8' }); } quadro.k.push(...quadro.janela); delete quadro.janela; // com a janela aberta, o que está atrás não responde
    const secoes = new Set(); const acha = (no, y) => { if (no.j && y + no.y < quadro.h) secoes.add(no.j); no.k?.forEach((f) => acha(f, y + no.y)); }; quadro.k.forEach((no) => acha(no, 0));
    const troca = (no) => { if (no.v?.[0] === '#' && !secoes.has(no.v)) no.v = t.arquivo; no.k?.forEach(troca); }; troca(quadro); // a seção ficou fora do quadro: o clique abre a página inteira
    quadros.set(`${p.nome}|${chave(t)}|${l}`, quadro);
  } catch (e) { console.log(`falhou: ${chave(t)} (${l}) ${e.message}`); process.exitCode = 1; }
  await aba.fecha(); feitas += 1; if (feitas % 40 === 0) console.log(`${feitas} de ${tarefas.length}`);
});

// ------------------------------------------------------------------ fotos: o Figma não abre WebP pelo plugin, então viram JPEG, ou PNG quando têm fundo transparente
const aba = await abre('800x600', true); await aba.vai('404.html');
for (const [nome, f] of fotos) {
  if (f.pronta) { f.dados = f.pronta; continue; }
  const bytes = nome.startsWith('data:') ? nome : `data:image/${/\.png$/.test(nome) ? 'png' : /\.jpe?g$/.test(nome) ? 'jpeg' : 'webp'};base64,${readFileSync(join(SITE, nome)).toString('base64')}`;
  f.dados = await aba.roda(`(async () => { const i = new Image(); i.src = ${JSON.stringify(bytes)}; await i.decode(); const e = Math.min(1, ${n2(f.w * 1.5)} / i.naturalWidth); const c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * e); c.height = Math.round(i.naturalHeight * e); const x = c.getContext('2d'); x.drawImage(i, 0, 0, c.width, c.height); const a = x.getImageData(0, 0, c.width, c.height).data; let v = false; for (let q = 3; q < a.length; q += 400) if (a[q] < 250) { v = true; break; } return c.toDataURL(v ? 'image/png' : 'image/jpeg', 0.84).split(',')[1]; })()`);
}
await aba.fecha(); await encerra();

const icones = Object.fromEntries(readdirSync(join(SITE, 'assets/icones')).filter((f) => f.endsWith('.svg')).map((f) => [f.replace('.svg', ''), readFileSync(join(SITE, 'assets/icones', f), 'utf8').replaceAll('currentColor', '#0e1b33').trim()]));
const grupos = [...Map.groupBy(pecas.sort((a, b) => /^Tela/.test(a.variante) - /^Tela/.test(b.variante) || (/^Tela/.test(a.variante) ? a.grupo.localeCompare(b.grupo) || b.no.w - a.no.w : 0)), (q) => q.grupo)].map(([nome, l]) => ({ nome, variantes: l.map((q) => ({ nome: q.variante ?? nome, no: q.no })) }));
const conta = (no) => 1 + (no.k ?? []).reduce((s, q) => s + conta(q), 0); let camadas = 0; quadros.forEach((q) => { camadas += conta(q); });
const saida = {
  versao: 1, estilos: ESTILOS_FIGMA, icones, svgs: [...svgs.keys()], fotos: [...fotos.values()].map((f) => f.dados),
  paginas: PAGINAS.map((p) => ({ nome: p.nome, wireframe: p.wireframe, ...(p.nome === 'Design system' && { pecas: grupos }), fluxos: p.fluxos.map((f) => ({ nome: f.nome, inicio: f.inicio, telas: f.telas.map((t) => ({ id: chave(t), nome: t.nome, nota: t.nota, quadros: [1440, 375].map((l) => quadros.get(`${p.nome}|${chave(t)}|${l}`)).filter(Boolean) })).filter((t) => t.quadros.length) })).filter((f) => f.telas.length) })).filter((p) => p.fluxos.length),
};
// todo clique precisa chegar a uma tela da mesma página
if (!filtro) saida.paginas.forEach((p) => {
  const ids = new Set(p.fluxos.flatMap((f) => f.telas.map((t) => t.id))); const soltos = new Map(); const anda = (no, de) => { if (no.v && !/^(https?:|#|VOLTA$)/.test(no.v) && !ids.has(no.v)) soltos.set(no.v, de); (no.k ?? []).forEach((q) => anda(q, de)); };
  p.fluxos.forEach((f) => f.telas.forEach((t) => t.quadros.forEach((q) => anda(q, t.id)))); soltos.forEach((de, v) => { console.log(`${p.nome}: o clique para ${v}, em ${de}, não leva a nenhuma tela`); process.exitCode = 1; });
});
const cru = JSON.stringify(saida); const gz = gzipSync(cru, { level: 9 }); writeFileSync(SAIDA, gz);
console.log(`${quadros.size} quadros, ${camadas} camadas, ${svgs.size} desenhos, ${fotos.size} fotos (${(saida.fotos.join('').length * 0.75 / 1048576).toFixed(1)} MB). ${posix.basename(SAIDA.pathname)}: ${(gz.length / 1048576).toFixed(1)} MB, ${((Date.now() - inicio) / 1000).toFixed(0)} s`);
process.exit(process.exitCode ?? 0);
