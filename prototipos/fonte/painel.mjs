// Só do protótipo, não vai para o CodeIgniter: o botão "Telas do protótipo" e o modo wireframe. O visual e o comportamento ficam em site/prototipo/.
import { h, icone } from './pecas.mjs';

export const CABECA = `<!-- só do protótipo: o modo wireframe e o botão "Telas do protótipo" -->
<link rel="stylesheet" href="~/prototipo/telas.css">
<script src="~/prototipo/telas.js"></script>
`;

export const painel = (tela, telas) => h`
<!-- só do protótipo: a lista de telas -->
<button class="prototipo-abre" type="button" data-abre="prototipo">${icone('window-sidebar')}<span>Telas do protótipo</span></button>
<dialog class="janela prototipo" id="prototipo" aria-labelledby="prototipo-titulo">
  <div class="janela__cabeca"><h2 id="prototipo-titulo">Telas do protótipo</h2><button class="botao botao--fantasma botao--icone" type="button" data-fecha aria-label="Fechar">${icone('x-lg')}</button></div>
  <div class="janela__corpo">
    <p><a class="botao botao--secundario botao--pequeno so-final" href="?wireframe">Ver como wireframe</a><a class="botao botao--secundario botao--pequeno so-rascunho" href="?final">Ver a tela final</a></p>
    <label class="chave"><input type="checkbox" role="switch" data-mostra-exemplos><span>Contornar o que é de exemplo (rosa) e as fotos de banco de imagens (verde)</span></label>
    <div class="prototipo__grupos">${[...new Set(telas.map((t) => t.grupo))].map((g) => h`<section><h3>${g}</h3><ul>${telas.filter((t) => t.grupo === g && t.nome).map((t) => `<li><a href="~/${t.arquivo}"${t.arquivo === tela.arquivo ? ' aria-current="page"' : ''}>${t.nome}</a></li>`)}</ul></section>`)}</div>
  </div>
</dialog>`;
