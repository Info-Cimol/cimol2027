/* CIMOL: galeria de fotos, na infraestrutura e nas notícias. Sem JavaScript, o link abre a imagem. */
(() => {
  'use strict';

  const { $, $$, icone, troca } = window.CIMOL;

  /* a foto abre grande, com setas do teclado */
  $$('[data-galeria]').forEach((galeria) => {
    const janela = document.createElement('dialog'); janela.className = 'ampliada'; janela.setAttribute('aria-label', 'Foto ampliada');
    janela.innerHTML = `<div class="ampliada__topo"><span data-posicao></span><button class="botao botao--fantasma botao--icone" type="button" data-fecha aria-label="Fechar">${icone('x-lg')}</button></div><div class="ampliada__palco"><button class="botao botao--secundario botao--icone" type="button" data-passo="-1" aria-label="Foto anterior">${icone('chevron-left')}</button><img alt=""><button class="botao botao--secundario botao--icone" type="button" data-passo="1" aria-label="Próxima foto">${icone('chevron-right')}</button></div><p class="ampliada__legenda" aria-live="polite"></p>`;
    document.body.append(janela);
    let atual = 0; const links = () => $$('li:not([hidden]) > a', galeria);
    const mostra = (n) => {
      const l = links(); atual = (n + l.length) % l.length; const foto = $('img', janela);
      foto.src = l[atual].href; foto.alt = $('img', l[atual]).alt; $('.ampliada__legenda', janela).textContent = l[atual].dataset.legenda; $('[data-posicao]', janela).textContent = `${atual + 1} de ${l.length}`;
    };
    galeria.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); mostra(links().indexOf(a)); janela.showModal(); });
    janela.addEventListener('click', (e) => { const p = e.target.closest('[data-passo]'); if (p) mostra(atual + Number(p.dataset.passo)); });
    janela.addEventListener('keydown', (e) => { const p = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (p) mostra(atual + p); });
    janela.addEventListener('close', () => links()[atual]?.focus());
    $('[data-filtro-galeria]')?.addEventListener('change', (e) => troca(() => {
      galeria.toggleAttribute('data-filtrada', !!e.target.value);
      [...galeria.children].forEach((li) => { li.hidden = !!e.target.value && li.dataset.tipo !== e.target.value; });
    }));
  });
})();
