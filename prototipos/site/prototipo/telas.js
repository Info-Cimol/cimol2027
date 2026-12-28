/* Só do protótipo, não vai para o CodeIgniter. Carrega antes da página, sem defer, para ela não piscar colorida.
   Modo wireframe (issue 6): ?wireframe no endereço liga, ?final desliga, e a escolha vale para as próximas telas. O visual está em telas.css. */
(() => {
  'use strict';

  const raiz = document.documentElement; const pede = new URLSearchParams(location.search);
  /* ponytail: o Firefox isola cada arquivo aberto com dois cliques e esquece a escolha na troca de tela; num servidor funciona */
  try {
    if (pede.has('wireframe')) sessionStorage.setItem('wireframe', '1');
    if (pede.has('final')) sessionStorage.removeItem('wireframe');
    raiz.classList.toggle('rascunho', Boolean(sessionStorage.getItem('wireframe')));
  } catch { raiz.classList.toggle('rascunho', pede.has('wireframe')); }

  /* a chave do botão "Telas do protótipo" contorna o que é de exemplo e as fotos de banco de imagens */
  const guarda = (v) => { try { if (v === undefined) return sessionStorage.getItem('exemplos') === '1'; sessionStorage.setItem('exemplos', v ? '1' : '0'); } catch { /* arquivo local sem armazenamento */ } return Boolean(v); };
  const mostra = (v) => raiz.classList.toggle('mostra-exemplos', v);
  mostra(guarda());
  document.addEventListener('DOMContentLoaded', () => {
    const chave = document.querySelector('[data-mostra-exemplos]');
    chave.checked = guarda(); chave.addEventListener('change', () => { guarda(chave.checked); mostra(chave.checked); });
  });

  document.addEventListener('click', (e) => { if (e.target.closest('[data-baixar]')) { e.preventDefault(); window.CIMOL.avisa('No protótipo, o arquivo não é baixado.'); } });
})();
