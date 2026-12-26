/* CIMOL: comportamento usado em todas as áreas. JavaScript puro (ES6+); só o menu do celular usa o Bootstrap.
   O que os outros arquivos precisam fica em window.CIMOL. */
(() => {
  'use strict';

  const DIA = 86400000;
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const icone = (nome) => `<svg class="bi" aria-hidden="true" focusable="false"><use href="#i-${nome}"/></svg>`;

  const dia = (iso) => { const [a, m, d] = iso.split('-').map(Number); return Date.UTC(a, m - 1, d); };
  /* as telas restritas do protótipo fixam o dia em data-hoje, para os prazos de exemplo fazerem sentido; no portal, é o dia de verdade */
  const hoje = () => { if (document.body.dataset.hoje) return dia(document.body.dataset.hoje); const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
  const diasAte = (iso) => Math.round((dia(iso) - hoje()) / DIA);
  const emDias = (n) => (n === 1 ? '1 dia' : `${n} dias`);

  /* troca o que aparece na tela com a transição nativa, quando o navegador tem */
  const troca = (f) => { if (reduzir || !document.startViewTransition) f(); else document.startViewTransition(f); };

  /* ---------------------------------------------------------- dígito de 7 segmentos, como o contador do museu */
  const SEGMENTOS = {
    a: '14,8 19,3 45,3 50,8 45,13 19,13', b: '56,14 61,19 61,44 56,49 51,44 51,19', c: '56,61 61,66 61,91 56,96 51,91 51,66',
    d: '14,102 19,97 45,97 50,102 45,107 19,107', e: '8,61 13,66 13,91 8,96 3,91 3,66', f: '8,14 13,19 13,44 8,49 3,44 3,19', g: '14,55 19,50 45,50 50,55 45,60 19,60',
  };
  const ACESOS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  /* escreve um número no visor; os segmentos são criados uma vez e depois só acendem e apagam */
  const visor = (el, valor, casas = 2) => {
    if (!el) return;
    if (valor === null) { el.innerHTML = ''; return; }
    const texto = String(valor).slice(-casas).padStart(casas, ' ');
    if (el.childElementCount !== casas) el.innerHTML = Array.from({ length: casas }, () => `<svg viewBox="0 0 64 110" focusable="false">${Object.entries(SEGMENTOS).map(([n, p]) => `<polygon class="seg" data-s="${n}" points="${p}"/>`).join('')}</svg>`).join('');
    [...el.children].forEach((svg, i) => { const acesos = texto[i] === ' ' ? '' : ACESOS[texto[i]]; [...svg.children].forEach((s) => s.classList.toggle('seg--aceso', acesos.includes(s.dataset.s))); });
  };

  $$('[data-visor]').forEach((el) => visor(el, el.dataset.visor, el.dataset.visor.length));

  /* ---------------------------------------------------------- recado no canto, depois de uma ação */
  const avisa = (texto) => {
    $('.recado[role]')?.remove();
    const el = document.createElement('div');
    el.className = 'recado'; el.setAttribute('role', 'status'); el.innerHTML = `${icone('check-circle-fill')}<span></span>`; el.lastChild.textContent = texto;
    document.body.append(el);
    setTimeout(() => el.remove(), 5000);
  };

  /* recado que atravessa a troca de página, como o flashdata do CodeIgniter: no /admin fica no alto da tela; nas outras áreas, no canto */
  const guardaRecado = (texto) => { try { sessionStorage.setItem('recado', texto); } catch { /* sem armazenamento: a página abre sem o recado */ } };
  try {
    const texto = sessionStorage.getItem('recado'); const lugar = $('[data-flash]'); sessionStorage.removeItem('recado');
    if (texto && !lugar) avisa(texto);
    if (texto && lugar) { lugar.innerHTML = `<div class="aviso aviso--sucesso flash" role="status">${icone('check-circle-fill')}<div></div><button class="botao botao--fantasma botao--icone" type="button" aria-label="Fechar o recado">${icone('x-lg')}</button></div>`; $('.aviso > div', lugar).textContent = texto; $('button', lugar).addEventListener('click', () => { lugar.innerHTML = ''; }); }
  } catch { /* sem armazenamento */ }

  /* ---------------------------------------------------------- janelas (dialog) */
  document.addEventListener('click', (e) => {
    const abre = e.target.closest('[data-abre]');
    if (abre) { document.getElementById(abre.dataset.abre)?.showModal(); return; }
    if (e.target.closest('[data-fecha]')) { e.target.closest('dialog')?.close(); return; }
    /* clicar no fundo fecha: o alvo é o próprio dialog só quando o clique cai fora do conteúdo */
    if (e.target.matches?.('dialog.janela')) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close(); }
  });

  /* ---------------------------------------------------------- submenus do topo */
  const fechaSubmenus = (menos) => $$('[data-submenu]').forEach((li) => { if (li === menos) return; $('.submenu', li).classList.remove('submenu--aberto'); $('.nav-principal__abre', li).setAttribute('aria-expanded', 'false'); });
  $$('[data-submenu]').forEach((li) => {
    const lista = $('.submenu', li); const abre = $('.nav-principal__abre', li); let espera;
    const muda = (aberto) => { fechaSubmenus(li); lista.classList.toggle('submenu--aberto', aberto); abre.setAttribute('aria-expanded', String(aberto)); };
    abre.addEventListener('click', () => muda(abre.getAttribute('aria-expanded') !== 'true'));
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { clearTimeout(espera); muda(true); } });
    li.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') espera = setTimeout(() => muda(false), 180); });
    li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) muda(false); });
    li.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lista.classList.contains('submenu--aberto')) { muda(false); abre.focus(); } });
  });

  /* ---------------------------------------------------------- menu do celular: fecha antes de rolar até a seção da mesma página */
  const painel = document.getElementById('menu-celular');
  painel?.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="#"]');
    if (!link?.hash || link.pathname !== location.pathname || !window.bootstrap) return;
    const destino = $(link.hash);
    if (!destino) return;
    e.preventDefault();
    painel.addEventListener('hidden.bs.offcanvas', () => {
      destino.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth' });
      history.pushState(null, '', link.hash);
      const titulo = $('h1, h2', destino) || destino;
      titulo.setAttribute('tabindex', '-1'); titulo.focus({ preventScroll: true });
    }, { once: true });
    window.bootstrap.Offcanvas.getOrCreateInstance(painel).hide();
  });

  /* ---------------------------------------------------------- menu lateral recolhido, lembrado entre as páginas */
  const recolhe = $('[data-recolhe]');
  if (recolhe) {
    const raiz = document.documentElement;
    const pintaLateral = () => { const fechado = raiz.classList.contains('lateral-recolhida'); recolhe.setAttribute('aria-expanded', String(!fechado)); $('.lateral__rotulo', recolhe).textContent = fechado ? 'Abrir o menu' : 'Recolher o menu'; $('use', recolhe).setAttribute('href', fechado ? '#i-layout-sidebar-inset' : '#i-layout-sidebar'); };
    recolhe.addEventListener('click', () => { const fechado = raiz.classList.toggle('lateral-recolhida'); try { localStorage.setItem('lateral', fechado ? '1' : '0'); } catch { /* sem armazenamento: vale só nesta página */ } pintaLateral(); });
    pintaLateral();
  }

  /* ---------------------------------------------------------- abas: setas do teclado, Home e End */
  $$('[role="tablist"]').forEach((lista) => {
    const abas = $$('[role="tab"]', lista);
    const ativa = (aba, foco) => {
      abas.forEach((a) => { const sim = a === aba; a.setAttribute('aria-selected', String(sim)); a.tabIndex = sim ? 0 : -1; const p = document.getElementById(a.getAttribute('aria-controls')); if (p) p.classList.toggle('painel--fechado', !sim); });
      if (foco) aba.focus();
      /* no celular as abas rolam de lado: traz a escolhida sem mexer na página */
      lista.scrollLeft = aba.offsetLeft - lista.offsetLeft - (lista.clientWidth - aba.clientWidth) / 2;
    };
    ativa(abas.find((a) => a.getAttribute('aria-selected') === 'true') || abas[0]);
    lista.addEventListener('click', (e) => { const a = e.target.closest('[role="tab"]'); if (a) ativa(a); });
    lista.addEventListener('keydown', (e) => {
      const i = abas.indexOf(document.activeElement); const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: abas.length - 1 }[e.key];
      if (n === undefined || i < 0) return;
      e.preventDefault(); ativa(abas[(n + abas.length) % abas.length], true);
    });
  });

  /* ---------------------------------------------------------- formulários: mostra o erro no campo e leva o foco ao primeiro */
  const confere = (el) => {
    const caixa = el.closest('.campo'); const par = el.dataset.igual && document.getElementsByName(el.dataset.igual)[0];
    el.setCustomValidity(par && par.value !== el.value ? 'diferente' : '');
    const erro = !el.checkValidity();
    caixa?.classList.toggle('campo--erro', erro);
    if (caixa) el.setAttribute('aria-invalid', String(erro));
    return !erro;
  };
  $$('form[data-valida]').forEach((form) => {
    form.noValidate = true;
    form.addEventListener('input', (e) => { if (e.target.closest('.campo--erro')) confere(e.target); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ruins = $$('input, select, textarea', form).filter((el) => !el.disabled && !confere(el));
      const resumo = $('[data-resumo-erros]', form);
      if (resumo) resumo.hidden = !ruins.length;
      if (ruins.length) { ruins[0].focus(); return; }
      const ok = form.dispatchEvent(new CustomEvent('cimol:enviar', { cancelable: true, detail: { botao: e.submitter } }));
      if (!ok) return;
      const { sucesso, destino, recado } = form.dataset;
      if (sucesso) { const alvo = document.getElementById(sucesso); form.hidden = true; alvo.hidden = false; alvo.focus(); }
      if (destino) { if (recado) guardaRecado(recado); location.href = destino; } else if (recado) avisa(recado);
    });
  });
  $$('[data-ver-senha]').forEach((b) => b.addEventListener('click', () => {
    const campo = b.previousElementSibling; const ver = campo.type === 'password';
    campo.type = ver ? 'text' : 'password'; b.setAttribute('aria-pressed', String(ver)); $('use', b).setAttribute('href', ver ? '#i-eye-slash' : '#i-eye');
  }));

  /* ---------------------------------------------------------- listas com busca, filtros e páginas
     cada [data-filtro="tipo"] (rádios ou select) compara com o data-tipo do item. data-nomes="notícia|notícias" escreve a contagem */
  const semAcento = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  $$('[data-lista]').forEach((lista) => {
    const busca = $('[data-busca]', lista); const paginas = $('[data-paginas]', lista); const [um, varios] = (lista.dataset.nomes || 'item|itens').split('|');
    const filtros = () => $$('[data-filtro]', lista).map((f) => [f.dataset.filtro, f.matches('select') ? f.value : $('input:checked', f)?.value || '']).filter(([, v]) => v);
    let pagina = 1;
    const desenha = () => {
      const itens = $$('[data-item]', lista); const porPagina = Number(lista.dataset.porPagina) || itens.length || 1; const termo = semAcento(busca?.value.trim() || ''); const usados = filtros();
      const achados = itens.filter((i) => usados.every(([k, v]) => (i.dataset[k] || '') === v) && (!termo || semAcento(i.dataset.texto || i.textContent).includes(termo)));
      const total = Math.max(1, Math.ceil(achados.length / porPagina)); pagina = Math.min(pagina, total);
      const visiveis = new Set(achados.slice((pagina - 1) * porPagina, pagina * porPagina));
      itens.forEach((i) => { i.hidden = !visiveis.has(i); });
      $('[data-vazio]', lista).hidden = achados.length > 0; $$('[data-some-vazia]', lista).forEach((el) => { el.hidden = !achados.length; });
      $('[data-contagem]', lista).textContent = termo || usados.length || 'contaSempre' in lista.dataset ? `${achados.length} ${achados.length === 1 ? um : varios}` : '';
      if (!paginas) return;
      paginas.hidden = total < 2;
      paginas.innerHTML = `<button type="button" data-ir="${pagina - 1}" aria-label="Página anterior"${pagina === 1 ? ' disabled' : ''}>${icone('chevron-left')}</button>${Array.from({ length: total }, (_, n) => `<button type="button" data-ir="${n + 1}" aria-label="Página ${n + 1}"${n + 1 === pagina ? ' aria-current="page"' : ''}>${n + 1}</button>`).join('')}<button type="button" data-ir="${pagina + 1}" aria-label="Próxima página"${pagina === total ? ' disabled' : ''}>${icone('chevron-right')}</button>`;
    };
    lista.addEventListener('input', (e) => { if (e.target === busca || e.target.closest('[data-filtro]')) { pagina = 1; desenha(); } });
    lista.addEventListener('click', (e) => {
      const ir = e.target.closest('[data-ir]');
      if (ir) { pagina = Number(ir.dataset.ir); desenha(); lista.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth' }); $('[aria-current="page"]', paginas).focus({ preventScroll: true }); }
      if (e.target.closest('[data-limpa]')) { if (busca) busca.value = ''; $$('[data-filtro]', lista).forEach((f) => { if (f.matches('select')) f.value = ''; else $('input', f).checked = true; }); pagina = 1; desenha(); (busca || $('[data-filtro]', lista)).focus(); }
    });
    lista.addEventListener('cimol:mudou', desenha);
    desenha();
  });

  window.CIMOL = { $, $$, icone, reduzir, hoje, dia, diasAte, emDias, troca, visor, avisa, guardaRecado, semAcento };
})();
