/* CIMOL: só do guia de estilo (design-system.html) e das molduras. Encolhe as telas de exemplo até caberem e marca no índice a seção que está na tela. */
(() => {
  'use strict';

  const { $$ } = window.CIMOL;

  /* aqui as peças são só amostra: os links para as telas ficam parados */
  document.addEventListener('click', (e) => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });

  const cabe = new ResizeObserver((lista) => lista.forEach(({ target, contentRect }) => target.style.setProperty('--escala', contentRect.width / target.dataset.largura)));
  $$('[data-largura]').forEach((quadro) => cabe.observe(quadro));

  const links = $$('.guia__indice a'); const faixa = links[0]?.closest('ul');
  const olha = new IntersectionObserver((lista) => lista.filter((e) => e.isIntersecting).forEach((e) => {
    const atual = links.find((a) => a.hash === `#${e.target.id}`); /* no alto da página, nenhum */
    links.forEach((a) => a.removeAttribute('aria-current')); atual?.setAttribute('aria-current', 'true');
    faixa.scrollLeft = atual ? atual.offsetLeft - faixa.clientWidth / 2 : 0; /* na faixa de cima, traz o item sem mexer na página */
  }), { rootMargin: '-25% 0px -70%' });
  $$('.guia__topo, .guia__secao').forEach((parte) => olha.observe(parte));
})();
