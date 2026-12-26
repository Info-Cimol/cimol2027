// Abre todas as telas do protótipo em todos os tamanhos e testa os fluxos com cliques. Mostra só o que tem problema.
// uso, de dentro de prototipos/:
//   node ferramentas/conferir.mjs                 tudo
//   node ferramentas/conferir.mjs telas admin/    só as telas cujo caminho começa com admin/ (aceita expressão regular)
//   node ferramentas/conferir.mjs fluxos          só os cliques
import { readFileSync, readdirSync } from 'node:fs';
import { SITE, AJUDA, pausa, abre, emFila, encerra } from './chrome.mjs';

const [parte = 'tudo', comeco = ''] = process.argv.slice(2);
// 720x450 é a tela de 1440x900 com zoom de 200%
const TAMANHOS = ['1440x900', '1366x657', '1024x768', '820x1180', '720x450', '390x844', '375x812', '360x800'];
const CONTRASTE = readFileSync(new URL('./contraste.js', import.meta.url), 'utf8');

// ------------------------------------------------------------------ o que é conferido em cada tela (roda dentro da página)
const exame = (L) => { // a largura vem de fora: no celular o innerWidth estica junto com a sobra e esconderia o erro
  const p = []; const nome = (e) => `${e.tagName.toLowerCase()}${e.id ? `#${e.id}` : ''}${String(e.className.baseVal ?? e.className).trim().split(/\s+/).filter(Boolean).slice(0, 2).map((c) => `.${c}`).join('')}`;
  const sobra = document.documentElement.scrollWidth - L; if (sobra > 0) p.push(`rola para o lado ${sobra}px`);
  const pais = function* pais(e) { for (let x = e; x && x !== document.body; x = x.parentElement) yield [x, getComputedStyle(x)]; };
  const some = (e) => !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || e.closest('.visually-hidden, .pular, dialog:not([open]), [aria-hidden="true"]') || [...pais(e)].some(([, c]) => c.clipPath === 'inset(50%)');
  const recorta = (e) => [...pais(e)].filter(([, c]) => c.overflowX !== 'visible').map(([x]) => x.getBoundingClientRect());
  const solto = (e) => [...pais(e)].some(([, c]) => /fixed|sticky/.test(c.position));
  // texto cortado na borda e texto por cima de texto
  const linhas = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const faixa = document.createRange();
  while (w.nextNode()) {
    const t = w.currentNode; const e = t.parentElement; if (!t.textContent.trim() || e.closest('script, style, template, svg, noscript, option') || some(e)) continue;
    faixa.selectNodeContents(t); const recortes = recorta(e); const preso = solto(e);
    for (const l of faixa.getClientRects()) {
      if (l.width < 2 || l.right <= 0 || l.left >= L) continue; if (!recortes.length && !preso && (l.right > L + 1 || l.left < -1)) p.push(`texto cortado na borda: ${nome(e)}`);
      // só conta a parte que aparece: reticências e carrosséis escondem o resto
      const r = recortes.reduce((a, b) => new DOMRect(Math.max(a.left, b.left), Math.max(a.top, b.top), Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)), Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))), l);
      if (!preso && r.width > 1 && r.height > 1) linhas.push([r, e, t]);
    }
  }
  linhas.sort((a, b) => a[0].top - b[0].top);
  for (let i = 0; i < linhas.length; i++) for (let j = i + 1; j < linhas.length && linhas[j][0].top < linhas[i][0].bottom; j++) {
    const [a, ea, ta] = linhas[i]; const [b, eb, tb] = linhas[j]; if (ta === tb) continue;
    const x = Math.min(a.right, b.right) - Math.max(a.left, b.left); const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    // entrelinha apertada faz as caixas de linha se tocarem; só conta quando pega mais de 40% da altura
    if (x > 3 && y > Math.min(a.height, b.height) * 0.4) p.push(`texto sobre texto: ${nome(ea)} "${ta.textContent.trim().slice(0, 18)}" x ${nome(eb)} "${tb.textContent.trim().slice(0, 18)}"`);
  }
  // nomes, textos alternativos, ids e alvos de toque
  const ids = {}; document.querySelectorAll('[id]').forEach((e) => { ids[e.id] = (ids[e.id] || 0) + 1; }); Object.entries(ids).filter(([, n]) => n > 1).forEach(([i]) => p.push(`id repetido: ${i}`));
  document.querySelectorAll('img:not([alt])').forEach((e) => p.push(`imagem sem alt: ${e.src.split('/').pop()}`));
  document.querySelectorAll('img').forEach((e) => { if (!some(e) && e.complete && !e.naturalWidth) p.push(`imagem não carregou: ${e.src.split('/').pop()}`); });
  document.querySelectorAll('a[href], button, input, select, textarea, [role="textbox"]').forEach((e) => {
    if (!e.checkVisibility({ visibilityProperty: true }) || e.type === 'hidden') return;
    const rotulo = e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(' ').map((i) => document.getElementById(i)?.textContent).join('') || [...(e.labels || [])].map((l) => l.textContent).join('') || e.textContent || e.title || [...e.querySelectorAll('img')].map((i) => i.alt).join('');
    if (!rotulo.trim()) p.push(`controle sem nome: ${nome(e)}`);
    const r = (e.labels?.[0] && /radio|checkbox|file/.test(e.type) ? e.labels[0] : e).getBoundingClientRect(); const emTexto = e.tagName === 'A' && getComputedStyle(e).display === 'inline';
    if (!emTexto && !some(e) && r.width && (r.width < 24 || r.height < 24)) p.push(`alvo pequeno (${Math.round(r.width)}x${Math.round(r.height)}): ${nome(e)}`);
  });
  const niveis = [...document.querySelectorAll('h1, h2, h3, h4')].filter((e) => e.checkVisibility() && !e.closest('dialog')).map((e) => +e.tagName[1]); if (niveis.filter((n) => n === 1).length !== 1) p.push(`h1: ${niveis.filter((n) => n === 1).length}`);
  niveis.forEach((n, i) => { if (i && n - niveis[i - 1] > 1) p.push(`título pula de h${niveis[i - 1]} para h${n}`); });
  return [...new Set(p)];
};

// ------------------------------------------------------------------ fluxos: cada passo devolve true ou lança um erro; entre passos a página pode ter mudado
/* eslint-disable no-undef */
const FLUXOS = [
  ['login: conta errada mostra o erro', 'login.html', async () => { poe('[name="conta"]', 'ninguem@exemplo.com'); poe('[name="senha"]', 'qualquer1'); clica('form [type="submit"]'); await espera(700); return igual(ve('.aviso--erro'), true); }],
  ['login: estudante', 'login.html', async () => { poe('[name="conta"]', '2027001'); poe('[name="senha"]', 'qualquer1'); clica('form [type="submit"]'); return true; }, async () => igual(location.pathname.endsWith('estudante/horarios.html'), true)],
  ['login: servidor', 'login.html', async () => { poe('[name="conta"]', 'rogerio@exemplo.com'); poe('[name="senha"]', 'qualquer1'); clica('form [type="submit"]'); return true; }, async () => igual(location.pathname.endsWith('servidor/painel.html'), true)],
  ['login: administrador', 'login.html', async () => { poe('[name="conta"]', 'bianca@exemplo.com'); poe('[name="senha"]', 'qualquer1'); clica('form [type="submit"]'); return true; }, async () => igual(location.pathname.endsWith('admin/dashboard.html'), true)],
  ['recuperar a senha', 'recuperar-senha.html', async () => { clica('form [type="submit"]'); igual(ve('.campo--erro'), true); poe('[name="conta"]', 'marina@exemplo.com'); clica('form [type="submit"]'); await espera(300); return igual(ve('#mandado'), true); }],
  ['contato: erro e depois sucesso', 'contato.html', async () => { clica('form [type="submit"]'); igual($$('.campo--erro').length > 2, true); poe('[name="nome"]', 'Pessoa Exemplo'); poe('[name="email"]', 'pessoa@exemplo.com'); if ($('[name="setor"]').tagName === 'SELECT') poe('[name="setor"]', $('[name="setor"]').options[1].value); poe('[name="mensagem"]', 'Mensagem de teste para a escola.'); clica('form [type="submit"]'); await espera(400); return igual(ve('#enviada'), true); }],
  ['cursos: filtro por modalidade', 'cursos/index.html', async () => { const cartazes = () => $$('.cartaz').filter((e) => e.checkVisibility()).length; igual(cartazes(), 8); poe('[name="modalidade"][value="concomitante"]', true); await espera(700); return igual(cartazes(), 4); }],
  ['notícias: busca sem resultado', 'noticias/index.html', async () => { poe('[name="busca"]', 'xyzxyz'); await espera(500); igual(ve('[data-vazio]'), true); clica('[data-limpa]'); await espera(500); return igual(itens() > 0, true); }],
  ['infraestrutura: foto abre grande', 'a-escola/infraestrutura.html', async () => { clica('[data-galeria] a'); await espera(400); return igual(ve('dialog.ampliada'), true); }],
  ['calendário: mês e lista', 'calendario.html', async () => { poe('[name="vista"][value="lista"]', true); await espera(500); return igual($$('[name="vista"]').length, 2); }],

  ['painel: contatos lidos mudam o contador', 'admin/contatos/index.html', async () => { localStorage.clear(); location.href = '1.html'; return true; }, async () => { igual(texto('[data-quantas]'), '2'); clica('[data-respondida]'); igual(texto('[data-respondida]'), 'Respondida'); clica('[data-nao-lida]'); return true; }, async () => { igual(texto('[data-quantas]'), '3'); igual(ve('.flash'), true); clica('.flash button'); igual(ve('.flash'), false); localStorage.clear(); return true; }],
  ['painel: excluir pede confirmação', 'admin/noticias/index.html', async () => { const antes = texto('[data-contagem]'); clica('[data-exclui]'); igual(ve('#excluir'), true); clica('[data-confirma]'); await espera(500); return igual([antes, texto('[data-contagem]')], ['14 notícias', '13 notícias']); }],
  ['painel: categoria com notícias não sai', 'admin/noticias/categorias.html', async () => { clica('[data-exclui]'); igual(texto('#excluir h2'), 'Não dá para excluir'); return igual(ve('[data-confirma]'), false); }],
  ['painel: criar e repetir categoria', 'admin/noticias/categorias.html', async () => { poe('[name="nome"]', 'Olimpíadas'); clica('[data-form-categoria] [type="submit"]'); igual($$('[data-categorias] tbody tr').length, 7); igual($$('[data-categorias] code').at(-1).textContent, '/noticias?categoria=olimpiadas'); poe('[name="nome"]', 'olimpíadas'); clica('[data-form-categoria] [type="submit"]'); return igual(texto('[data-form-categoria] .campo--erro .campo__erro'), 'Já existe uma categoria com esse nome.'); }],
  ['painel: notícia sem texto não publica', 'admin/noticias/novo.html', async () => { poe('[name="titulo"]', 'Título de teste à noite'); poe('[name="resumo"]', 'Resumo'); poe('[name="categoria"]', 'feiras'); igual(texto('[data-endereco]'), 'titulo-de-teste-a-noite'); clica('[data-botao-publicar]'); await espera(200); igual(ve('[data-editor]') && $('[data-editor]').closest('.campo').classList.contains('campo--erro'), true); poe('[name="status"][value="rascunho"]', true); return igual(texto('[data-botao-publicar]'), 'Salvar rascunho'); }],
  ['painel: foto grande ou de outro tipo é recusada', 'admin/noticias/novo.html', async () => { const d = new DataTransfer(); d.items.add(new File([new Uint8Array(6 * 1048576)], 'grande.jpg')); d.items.add(new File(['x'], 'texto.txt')); d.items.add(new File(['x'], 'boa.png')); const i = $('[data-galeria] input[type="file"]'); i.files = d.files; i.dispatchEvent(new Event('change')); await espera(200); igual($$('.foto-enviada').length, 1); igual($('.foto-enviada [name="capa"]').checked, true); return igual(texto('[data-erros-envio]').includes('limite é 5 MB') && texto('[data-erros-envio]').includes('texto.txt'), true); }],
  ['painel: evento sugere quem vê e confere as datas', 'admin/calendario/novo.html', async () => { poe('[name="titulo"]', 'Conselho'); poe('[name="tipo"]', 'conselho'); igual($('[name="visibilidade"]:checked').value, 'privado'); poe('[name="visibilidade"][value="publico"]', true); poe('[name="tipo"]', 'notas'); igual($('[name="visibilidade"]:checked').value, 'publico'); poe('[name="data_inicio"]', '2027-05-10'); poe('[name="data_fim"]', '2027-05-09'); clica('form [type="submit"]'); await espera(200); return igual(texto('.campo--erro .campo__erro'), 'O fim não pode vir antes do começo.'); }],
  ['painel: trocar quem vê direto na lista', 'admin/calendario/index.html', async () => { const linha = $('[data-item]'); const antes = linha.dataset.visivel; clica('[data-troca-visivel]'); igual(linha.dataset.visivel !== antes, true); poe('[name="visivel"][value="privado"]', true); await espera(400); return igual($$('[data-item]').filter((e) => e.checkVisibility()).every((e) => e.dataset.visivel === 'privado'), true); }],
  ['painel: documento exige arquivo', 'admin/comunicados/novo.html', async () => { poe('[name="tipo"][value="Documento"]', true); poe('[name="titulo"]', 'Ata'); $('.editor__texto').innerHTML = '<p>Texto</p>'; clica('[data-botao-publicar]'); await espera(300); return igual(texto('[data-erros-envio]').startsWith('Falta o arquivo.'), true); }],
  ['painel: grade soma as horas', 'admin/cursos/grade.html?id=informatica-concomitante', async () => { const horas = () => Number($('[data-total-voz]').textContent.replace('.', '').match(/\d+/)[0]); const antes = horas(); clica('[data-nova]'); poe('[name="nome"]', 'Redes'); poe('[name="ch"]', '80'); clica('[data-botao-disciplina]'); await espera(200); igual(horas(), antes + 80); const li = $$('.disciplinas li').find((x) => x.innerText.includes('Redes')); $('[data-move="-1"]', li).click(); igual(li.nextElementSibling !== null, true); $('[data-tira]', li).click(); return igual(horas(), antes); }],
  ['painel: choque de horário', 'admin/turmas/horarios.html?id=INFO-2A-2027', async () => { const n = $$('[data-abre-aula]').length; clica('[data-nova-aula="0"]'); poe('[name="de"]', '07:30'); poe('[name="ate"]', '08:20'); poe('[name="nome"]', $('[name="nome"]').options[1].value); poe('[name="prof"]', 'Prof. Exemplo'); clica('[data-botao-aula]'); await espera(200); igual(texto('[data-choque]').startsWith('Choque de horário.'), true); poe('[name="de"]', '18:00'); poe('[name="ate"]', '18:50'); clica('[data-botao-aula]'); await espera(200); igual($$('[data-abre-aula]').length, n + 1); return igual(ve('#aula'), false); }],
  ['painel: código da turma sai sozinho', 'admin/turmas/novo.html', async () => { poe('[name="curso"]', 'informatica-concomitante'); poe('[name="letra"]', 'n'); igual($('[name="etapa"]').options.length, 4); return igual($('[name="codigo"]').value, 'INFO-1N-2027'); }],
  ['painel: e-mail repetido', 'admin/usuarios/novo.html', async () => { poe('[name="perfil"][value="Servidor"]', true); igual(ve('[name="turma"]'), false); poe('[name="nome"]', 'Pessoa Exemplo'); poe('[name="email"]', 'marina@exemplo.com'); poe('[name="senha"]', 'segredo123'); clica('form [type="submit"]'); await espera(200); return igual(texto('.campo--erro .campo__erro'), 'Este e-mail já é de Marina Exemplo.'); }],
  ['painel: editar mantém o próprio e-mail e trava a própria conta', 'admin/usuarios/editar.html?id=4', async () => { igual($('[name="email"]').value, 'bianca@exemplo.com'); igual($('[name="ativo"]').disabled, true); clica('form [type="submit"]'); return true; }, async () => igual([location.pathname.endsWith('usuarios/index.html'), texto('.flash')], [true, 'Usuário salvo.'])],
  ['painel: importar aponta cada erro', 'admin/usuarios/importar.html', async () => { clica('[data-exemplo-csv]'); await espera(300); igual($$('[data-ruim] td:last-child').map((e) => e.textContent), ['E-mail inválido', 'Este e-mail já tem conta', 'Esta turma não existe']); return igual(texto('[data-importar]'), 'Importar 3 estudantes'); }],
];

// ------------------------------------------------------------------ um Chrome só, com várias abas
let ruins = 0;
if (parte !== 'fluxos') {
  const telas = readdirSync(SITE, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.html') && !f.startsWith('assets/') && new RegExp(`^(?:${comeco})`).test(f)).sort();
  const achados = new Map();
  // a mesma aba passa pelos 8 tamanhos: abrir outra é o que mais demora
  await emFila(telas, 8, async (tela) => {
    const aba = await abre(TAMANHOS[0], true);
    for (const tamanho of TAMANHOS) {
      const anota = (o) => { if (!achados.has(o)) achados.set(o, new Map()); const m = achados.get(o); m.set(tela, [...(m.get(tela) ?? []), tamanho.split('x')[0]]); };
      try {
        await aba.mede(tamanho); await aba.vai(tela); (await aba.roda(`(${exame})(${parseInt(tamanho, 10)})`)).forEach(anota);
        if (/^(1440|390)x/.test(tamanho)) JSON.parse(await aba.roda(CONTRASTE)).ruins.forEach((r) => anota(`contraste baixo: ${r}`));
        await aba.roda('localStorage.clear(); sessionStorage.clear()'); aba.erros.splice(0).forEach((e) => anota(`erro de JavaScript: ${e}`));
      } catch (e) { anota(`não deu para conferir: ${e.message}`); }
    }
    await aba.fecha();
  });
  for (const [o, onde] of [...achados].sort(([a], [b]) => a.localeCompare(b))) { ruins++; console.log(`- ${o}\n    ${[...onde].slice(0, 6).map(([t, l]) => `${t} (${l.join(', ')})`).join('\n    ')}${onde.size > 6 ? `\n    e mais ${onde.size - 6} telas` : ''}`); }
  console.log(`${telas.length} telas em ${TAMANHOS.length} tamanhos: ${achados.size ? `${achados.size} problemas` : 'nenhum problema'}`);
}
if (parte !== 'telas') {
  let falhas = 0;
  await emFila(FLUXOS, 4, async ([nome, tela, ...passos]) => {
    const aba = await abre('1440x900', true);
    try { await aba.vai(tela); for (const [i, passo] of passos.entries()) { if (i) { await pausa(700); await aba.pronta(); } await aba.roda(`(async () => { ${AJUDA} return await (${passo})(); })()`); } if (aba.erros.length) throw new Error(aba.erros[0]); } catch (e) { falhas++; console.log(`- ${nome}: ${e.message.replace(/^Error: /, '')}`); }
    await aba.fecha();
  });
  ruins += falhas; console.log(`${FLUXOS.length} fluxos: ${falhas ? `${falhas} com problema` : 'todos certos'}`);
}
await encerra();
process.exit(ruins ? 1 : 0);
