// Refaz a imagem que aparece quando alguém compartilha o site: a capa da Início em 1200x630, sem menu, sem botões e sem data.
// Rode de novo quando trocar a foto da capa. uso, de dentro de prototipos/: node ferramentas/compartilhar.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, abre, encerra } from './chrome.mjs';

const CSS = `.pular, .portais, .topo, .abertura .acoes, .prototipo-abre, .sinaleira__nota { display: none !important; }
  .abertura { --altura: 630px !important; }
  .abertura__texto { gap: 26px !important; }
  .abertura__marca { width: 232px; height: auto; }
  .lema { font-size: 82px !important; }
  .destaque { max-width: 17em !important; font-size: 29px !important; line-height: 1.35 !important; }
  .sinaleira--pendurada { width: 214px !important; }
  .sinaleira__frase { font-size: 27px !important; }`;
const aba = await abre('1200x630', true); await aba.vai('index.html');
await aba.roda(`(() => {
  const { $, visor } = window.CIMOL; document.head.append(Object.assign(document.createElement('style'), { textContent: ${JSON.stringify(CSS)} }));
  $('.abertura__texto').prepend(Object.assign(new Image(), { src: 'assets/img/marca/marca-branca.svg', className: 'abertura__marca' }));
  $('.abertura .destaque').textContent = 'Escola técnica estadual em Taquara, no Rio Grande do Sul'; $('.abertura [data-frase]').textContent = 'cursos técnicos gratuitos'; visor($('.abertura [data-digitos]'), 8, 1);
  return new Promise((r) => setTimeout(r, 900));
})()`);
const { data } = await aba.S('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
writeFileSync(join(SITE, 'assets/img/compartilhar.jpg'), Buffer.from(data, 'base64')); console.log('compartilhar.jpg refeito'); await encerra();
