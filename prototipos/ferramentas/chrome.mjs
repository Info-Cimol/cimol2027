// Abre o Chrome sem janela e controla as abas pelo protocolo de depuração. Usado por conferir.mjs e por ../figma/extrair.mjs.
import { mkdtempSync, rmSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const SITE = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
// atalhos para os passos que rodam dentro da página: achar, clicar, preencher e comparar
export const AJUDA = `const { $, $$ } = window.CIMOL; const espera = (ms) => new Promise((r) => setTimeout(r, ms)); const acha = (s) => { const e = typeof s === 'string' ? $(s) : s; if (!e) throw new Error('não achei ' + s); return e; };
const clica = (s) => acha(s).click(); const poe = (s, v) => { const e = acha(s); if (/checkbox|radio/.test(e.type)) e.checked = v; else e.value = v; ['input', 'change'].forEach((t) => e.dispatchEvent(new Event(t, { bubbles: true }))); };
const ve = (s) => !!$(s)?.checkVisibility(); const texto = (s) => acha(s).innerText.trim(); const igual = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('esperava ' + JSON.stringify(b) + ', veio ' + JSON.stringify(a)); return true; };
const itens = () => $$('[data-item]').filter((e) => e.checkVisibility()).length; const botaoCom = (t, onde = document) => [...onde.querySelectorAll('button, a')].find((b) => b.checkVisibility() && b.innerText.trim() === t);`;
export const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const perfil = mkdtempSync(join(tmpdir(), 'conferir-'));
const chrome = spawn(process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--hide-scrollbars', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const endereco = await new Promise((ok) => { let b = ''; chrome.stderr.on('data', (d) => { b += d; const m = b.match(/listening on (ws:\S+)/); if (m) ok(m[1]); }); });
const ws = new WebSocket(endereco); await new Promise((r) => { ws.onopen = r; });
let id = 0; const espera = new Map(); const erros = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { espera.get(m.id)?.(m.result ?? m); espera.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') erros.get(m.sessionId)?.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] ?? 'erro'); };
export const manda = (method, params = {}, sessionId) => new Promise((r) => { const i = ++id; espera.set(i, r); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
export const abre = async (tamanho, reduzido) => {
  const { browserContextId } = await manda('Target.createBrowserContext'); const { targetId } = await manda('Target.createTarget', { url: 'about:blank', browserContextId }); // cada aba é uma janela anônima: uma tela não herda o que outra guardou
  const { sessionId } = await manda('Target.attachToTarget', { targetId, flatten: true }); const S = (m, p) => manda(m, p, sessionId);
  const mede = (t) => { const [width, height] = t.split('x').map(Number); return S('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 }); };
  await S('Page.enable'); await S('Runtime.enable'); await mede(tamanho); if (reduzido) await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const roda = async (expression) => { const r = await S('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description?.split('\n')[0] ?? 'erro'); return r.result?.value; };
  const pronta = async () => { for (let i = 0; i < 100; i++) { await pausa(50); try { if (await roda('document.readyState === "complete" && !!window.CIMOL && document.fonts.status === "loaded"')) return; } catch { /* a página ainda está trocando */ } } };
  erros.set(sessionId, []);
  return { S, roda, pronta, mede, erros: erros.get(sessionId), vai: async (tela) => { const [arquivo, busca] = tela.split('?'); await S('Page.navigate', { url: pathToFileURL(join(SITE, arquivo)).href + (busca ? `?${busca}` : '') }); await pronta(); }, fecha: () => manda('Target.disposeBrowserContext', { browserContextId }) };
};
export const emFila = async (lista, abas, faz) => { const fila = [...lista]; await Promise.all(Array.from({ length: abas }, async () => { while (fila.length) await faz(fila.shift()); })); };
export const encerra = async () => { const saiu = new Promise((r) => { chrome.once('exit', r); }); manda('Browser.close'); await saiu; rmSync(perfil, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 }); };
