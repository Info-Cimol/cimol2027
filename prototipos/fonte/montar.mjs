// Monta o protótipo em HTML estático. Sem dependências: node prototipos/fonte/montar.mjs
// Cada tela é um objeto { arquivo, grupo, nome, titulo, layout, corpo }. O HTML pronto vai para prototipos/site/.
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { SITE } from './pecas.mjs';
import { molduraPublica } from './molduras.mjs';

// a ordem daqui é a da lista "Telas do protótipo"
const PARTES = ['publicas', 'acesso', 'admin', 'design-system'];
const abre = async (nome) => (existsSync(new URL(nome, import.meta.url)) ? import(nome) : {});
const TELAS = []; const ARQUIVOS = {};
for (const p of PARTES) { const m = await abre(`./telas/${p}.mjs`); TELAS.push(...(m.TELAS ?? [])); Object.assign(ARQUIVOS, m.ARQUIVOS); }
const prototipo = await abre('./painel.mjs');

const LAYOUTS = {
  publico: (t) => molduraPublica(t.ativo, t.corpo),
  simples: (t) => t.corpo, // a tela traz a própria moldura (login, área restrita e admin)
};
const caminho = (nome, tipo) => (nome.includes('/') ? `~/${nome}.${tipo}` : `~/assets/${tipo}/${nome}.${tipo}`);

const documento = (t) => {
  const comPainel = prototipo.painel && !t.semPainel;
  const corpo = `${LAYOUTS[t.layout || 'publico'](t)}${comPainel ? prototipo.painel(t, TELAS) : ''}`;
  const nomes = [...new Set([...[...corpo.matchAll(/#i-([\w-]+)/g)].map((m) => m[1]), ...(t.icones || [])])].sort();
  const simbolos = nomes.map((n) => { const s = readFileSync(join(SITE, 'assets/icones', `${n}.svg`), 'utf8'); return `<symbol id="i-${n}" viewBox="${s.match(/viewBox="([^"]+)"/)[1]}">${s.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '').replace(/\s+/g, ' ').trim()}</symbol>`; }).join('');
  const css = ['base', 'tokens', 'componentes', ...(t.css || ['publico'])]; const js = ['comum', ...(t.js || ['publico'])];
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t.titulo}</title>
<meta name="description" content="${t.descricao || 'CIMOL, escola técnica estadual em Taquara, RS.'}">${t.publica === false || (t.layout && t.layout !== 'publico') ? '\n<meta name="robots" content="noindex">' : `
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="CIMOL">
<meta property="og:title" content="${t.titulo}">
<meta property="og:description" content="${t.descricao || 'Escola técnica estadual em Taquara, com 8 cursos gratuitos.'}">
<meta property="og:image" content="~/assets/img/compartilhar.jpg">`}
<meta name="theme-color" content="#0e1b33">
<link rel="icon" href="~/assets/img/marca/favicon.svg" type="image/svg+xml">
<link rel="icon" href="~/assets/img/marca/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="~/assets/img/marca/favicon-180.png">
<link rel="preload" href="~/assets/fonts/palanquin-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="~/assets/fonts/barlow-condensed-700.woff2" as="font" type="font/woff2" crossorigin>
${css.map((c) => `<link rel="stylesheet" href="${caminho(c, 'css')}">`).join('\n')}
${comPainel ? prototipo.CABECA : ''}<script src="~/assets/vendor/bootstrap/bootstrap.bundle.min.js" defer></script>
${js.map((s) => `<script src="${caminho(s, 'js')}" defer></script>`).join('\n')}
</head>
<body${t.classe ? ` class="${t.classe}"` : ''}${t.hoje ? ` data-hoje="${t.hoje}"` : ''}>
<!-- Gerado por prototipos/fonte/montar.mjs: mude lá, não aqui. data-exemplo marca conteúdo inventado; data-ilustrativa, foto do Unsplash. -->
<svg hidden xmlns="http://www.w3.org/2000/svg">${simbolos}</svg>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
${corpo}
</body>
</html>
`;
  return html.replaceAll('~/', '../'.repeat(t.arquivo.split('/').length - 1)).replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n');
};

const vistos = new Set();
for (const [arquivo, conteudo] of Object.entries(ARQUIVOS)) { const destino = join(SITE, arquivo); mkdirSync(dirname(destino), { recursive: true }); writeFileSync(destino, conteudo); }
for (const t of TELAS) {
  if (vistos.has(t.arquivo)) throw new Error(`tela repetida: ${t.arquivo}`); vistos.add(t.arquivo);
  const destino = join(SITE, t.arquivo); mkdirSync(dirname(destino), { recursive: true }); writeFileSync(destino, documento(t));
}
// confere os links entre as telas: um caminho que não existe derruba a montagem
let quebrados = 0;
for (const t of TELAS) for (const [, u] of readFileSync(join(SITE, t.arquivo), 'utf8').matchAll(/(?:href|src|action)="([^"#?:]+)(?:[#?][^"]*)?"/g)) if (!existsSync(join(SITE, dirname(t.arquivo), u))) { quebrados += 1; if (quebrados <= 12) console.log('link quebrado em', t.arquivo, '->', u); }
console.log(`${TELAS.length} telas montadas${quebrados ? `, ${quebrados} links quebrados` : ', nenhum link quebrado'}`);
if (quebrados && process.argv.includes('--rigoroso')) process.exit(1);
