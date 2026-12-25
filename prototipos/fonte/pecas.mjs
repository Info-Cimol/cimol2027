// Peças que se repetem nas telas. Cada função devolve HTML; no CodeIgniter viram views parciais. As molduras ficam em molduras.mjs.
// "~/" é trocado pelo caminho até a raiz do protótipo em cada página (montar.mjs).
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODALIDADES, CATEGORIAS, TIPOS } from './dados.mjs';

export const SITE = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');

export const h = (partes, ...v) => partes.reduce((s, p, i) => s + p + (i < v.length ? texto(v[i]) : ''), '');
const texto = (v) => (Array.isArray(v) ? v.map(texto).join('') : v === false || v === null || v === undefined ? '' : String(v));

export const icone = (nome) => `<svg class="bi" aria-hidden="true" focusable="false"><use href="#i-${nome}"/></svg>`;

const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const partes = (iso) => iso.split('-').map(Number);
export const dataCurta = (iso) => { const [, m, d] = partes(iso); return `${d} ${MES[m - 1]}`; };
export const dataLonga = (iso) => { const [a, m, d] = partes(iso); return `${d === 1 ? '1º' : d} de ${MESES[m - 1]} de ${a}`; };
export const periodo = (e) => {
  if (e.de === e.ate) return dataLonga(e.de);
  const [a, b] = [partes(e.de), partes(e.ate)]; const corta = a[0] !== b[0] ? /$^/ : a[1] !== b[1] ? / de \d{4}$/ : / de .*$/;
  return `de ${dataLonga(e.de).replace(corta, '')} a ${dataLonga(e.ate)}`;
};
// comAno mostra "nov 2019" no lugar de "nov": usado nas notícias de anos anteriores
export const quadroData = (iso, { semDia = false, comAno = false } = {}) => { const [a, m, d] = partes(iso); return `<time class="data${comAno ? ' data--ano' : ''}" datetime="${semDia ? iso.slice(0, 7) : iso}"><span class="data__dia">${semDia ? MES[m - 1] : d}</span><span class="data__mes">${semDia ? a : comAno ? `${MES[m - 1]} ${a}` : MES[m - 1]}</span></time>`; };
export const quadroNoticia = (n) => quadroData(n.data, { semDia: n.semDia, comAno: !n.semDia && n.data < '2026' });
export const dataNoticia = (n) => (n.semDia ? dataLonga(n.data).replace(/^\S+ de /, '') : dataLonga(n.data));

// largura e altura direto do arquivo WebP, para o navegador reservar o espaço
export const dimensoes = (arq) => {
  const b = readFileSync(join(SITE, 'assets/img', arq)); const tipo = b.toString('latin1', 12, 16);
  if (tipo === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (tipo === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
};
// todos os tamanhos que existirem na pasta, do menor para o maior: nome.webp, nome-640.webp, nome-p.webp
export const tamanhos = (nome) => {
  const pasta = dirname(join('assets/img', nome)); const base = nome.split('/').pop();
  const arqs = readdirSync(join(SITE, pasta)).filter((f) => new RegExp(`^${base}(-\\d+|-p)?\\.webp$`).test(f));
  if (!arqs.length) throw new Error(`sem imagem: ${nome}`);
  return arqs.map((f) => { const rel = join(dirname(nome), f).replaceAll('\\', '/').replace(/^\.\//, ''); return { rel, d: dimensoes(rel) }; }).sort((x, y) => x.d[0] - y.d[0]);
};
export const foto = (nome, alt, { sizes = '100vw', classe = '', extra = '', prioridade = false } = {}) => {
  const tams = tamanhos(nome);
  const maior = tams.at(-1); const ilustrativa = /^(pessoas|noticias)\//.test(nome);
  return `<img${classe && ` class="${classe}"`} src="~/assets/img/${maior.rel}"${tams.length > 1 ? ` srcset="${tams.map((t) => `~/assets/img/${t.rel} ${t.d[0]}w`).join(', ')}" sizes="${sizes}"` : ''} width="${maior.d[0]}" height="${maior.d[1]}" alt="${alt}"${prioridade ? ' fetchpriority="high"' : ' loading="lazy"'}${ilustrativa ? ' data-ilustrativa' : ''}${extra && ` ${extra}`}>`;
};

export const botao = (texto, href, tipo = 'primario', mais = '') => `<a class="botao botao--${tipo}" href="${href}"${mais && ` ${mais}`}>${texto}</a>`;
export const envia = (texto, tipo = 'primario', mais = '') => `<button class="botao botao--${tipo}" type="submit"${mais && ` ${mais}`}>${texto}</button>`;
export const selo = (tipo, texto, ic) => `<span class="selo selo--${tipo}">${ic ? icone(ic) : ''}${texto}</span>`;
export const seloModo = (m) => selo(m, MODALIDADES[m].nome, m);
export const seloCategoria = (c) => `<span class="selo selo--categoria" data-cor="${CATEGORIAS[c].cor}">${CATEGORIAS[c].nome}</span>`;
export const seloTipo = (t) => `<span class="selo selo--categoria" data-cor="${TIPOS[t].cor}">${icone(TIPOS[t].icone)}${TIPOS[t].nome}</span>`;
export const seloVisivel = (privado) => (privado ? selo('privado', 'Só para a equipe', 'lock-fill') : selo('publico', 'Público', 'globe2'));
export const aviso = (tipo, html, mais = '') => `<div class="aviso aviso--${tipo}"${mais && ` ${mais}`}>${icone({ sucesso: 'check-circle-fill', erro: 'exclamation-circle-fill', alerta: 'exclamation-triangle-fill', info: 'info-circle-fill' }[tipo])}<div>${html}</div></div>`;
export const vazio = (ic, titulo, texto, acao = '', mais = '') => `<div class="vazio"${mais && ` ${mais}`}>${icone(ic)}<h2>${titulo}</h2><p>${texto}</p>${acao}</div>`;
export const migalhas = (itens, raiz = ['Início', '~/index.html']) => `<nav class="migalhas" aria-label="Você está em"><ol>${[raiz, ...itens].map(([t, u], i, l) => `<li>${i === l.length - 1 ? `<span aria-current="page">${t}</span>` : `<a href="${u}">${t}</a>`}</li>`).join('')}</ol></nav>`;

let serie = 0;
export const zeraIds = () => { serie = 0; };
const novoId = (nome) => `${nome}-${++serie}`;
// campo de formulário: rótulo, dica, controle e mensagem de erro ligados por aria-describedby.
// obrigatorio: false escreve "(opcional)"; null é para buscas e filtros, que não são nem um nem outro
export const campo = (rotulo, { nome, tipo = 'text', dica = '', erro = 'Preencha este campo.', obrigatorio = true, opcoes = null, valor = '', extra = '', area = false, classe = '' } = {}) => {
  const id = novoId(nome || 'campo'); const ids = [dica && `${id}-dica`, `${id}-erro`].filter(Boolean).join(' ');
  const comum = `class="entrada" id="${id}" name="${nome || id}" aria-describedby="${ids}"${obrigatorio ? ' required' : ''}${extra && ` ${extra}`}`;
  const controle = opcoes ? `<select ${comum}>${opcoes.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${v}"${String(v) === String(valor) ? ' selected' : ''}>${t}</option>`; }).join('')}</select>`
    : area ? `<textarea ${comum}>${valor}</textarea>`
    : tipo === 'password' ? `<span class="campo__com-botao"><input ${comum} type="password" value="${valor}"><button class="botao botao--secundario botao--icone" type="button" data-ver-senha aria-label="Mostrar a senha" aria-pressed="false">${icone('eye')}</button></span>`
    : `<input ${comum} type="${tipo}" value="${valor}">`;
  return `<div class="campo${classe && ` ${classe}`}"><label class="campo__rotulo" for="${id}">${rotulo}${obrigatorio === false ? ' <span class="campo__opcional">(opcional)</span>' : ''}</label>${dica ? `<span class="campo__dica" id="${id}-dica">${dica}</span>` : ''}${controle}<span class="campo__erro" id="${id}-erro">${icone('exclamation-circle-fill')}<span>${erro}</span></span></div>`;
};
export const marcar = (texto, { nome = 'opcao', tipo = 'checkbox', marcado = false, extra = '' } = {}) => `<label class="marcar"><input type="${tipo}" name="${nome}"${marcado ? ' checked' : ''}${extra && ` ${extra}`}><span>${texto}</span></label>`;
export const chave = (texto, { nome, marcado = false, extra = '' } = {}) => `<label class="chave"><input type="checkbox" role="switch" name="${nome}"${marcado ? ' checked' : ''}${extra && ` ${extra}`}><span>${texto}</span></label>`;
export const filtros = (nome, legenda, opcoes, ativo = '') => `<fieldset class="filtros" data-filtro="${nome}"><legend class="visually-hidden">${legenda}</legend>${opcoes.map(([v, t, ic]) => `<label class="filtro"><input type="radio" name="${nome}" value="${v}"${v === ativo ? ' checked' : ''}><span>${ic ? icone(ic) : ''}${t}</span></label>`).join('')}</fieldset>`;

// o átomo do brasão, só o desenho, para usar grande no fundo
const ATOMO = readFileSync(join(SITE, 'assets/img/marca/brasao-branco.svg'), 'utf8').match(/fill-rule="evenodd" d="([^"]+)"/)[1];
export const atomo = (classe = '') => `<svg class="atomo${classe && ` ${classe}`}" viewBox="24 76 122 136" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="${ATOMO}"/></svg>`;

// a sinaleira com contador. "numero" já vem pronto do servidor; sem ele, quem escreve no visor é o JavaScript da tela
export const sinaleira = ({ classe = '', href = '', estado = 'verde', frase, nota, dados = '', numero = '' }) => {
  const tag = href ? 'a' : 'div';
  return `<${tag} class="sinaleira${classe && ` ${classe}`}"${href && ` href="${href}"`} data-estado="${estado}"${dados && ` ${dados}`}><span class="sinaleira__luzes" aria-hidden="true"><span class="sinaleira__luz" data-luz="vermelho"></span><span class="sinaleira__luz" data-luz="amarelo"></span><span class="sinaleira__luz" data-luz="verde"></span></span><span class="sinaleira__visor" aria-hidden="true" data-digitos${numero !== '' ? ` data-visor="${numero}"` : ''}></span><span class="sinaleira__texto"><strong class="sinaleira__frase" data-frase>${frase}</strong><span class="sinaleira__nota" data-nota>${nota}</span></span></${tag}>`;
};

// ------------------------------------------------------------------ cartões, listas e janelas
export const linkCurso = (c) => `~/cursos/tecnico-em-${c.slug}-integrado.html`;
export const exemplo = (x) => (x ? ' data-exemplo' : '');
export const cartaoNoticia = (n, { classe = '', nivel = 'h3', sizes = '(min-width: 992px) 33vw, 100vw' } = {}) => h`
<article class="noticia${classe && ` ${classe}`}" data-categoria="${n.categoria}"${exemplo(n.exemplo)}>
  <div class="noticia__foto">${foto(n.foto, '', { sizes })}${quadroNoticia(n)}</div>
  <div class="noticia__texto">${seloCategoria(n.categoria)}<${nivel} class="noticia__titulo"><a href="~/noticias/${n.slug}.html">${n.titulo}</a></${nivel}><p>${n.resumo}</p></div>
</article>`;
const FUNDOS = { eletronica: 'azul', eletrotecnica: 'ouro', mecanica: 'claro', moveis: 'azul', 'design-de-moveis': 'noite', quimica: 'azul', informatica: 'ouro', 'meio-ambiente': 'claro' };
export const cartaz = (c, modo) => h`
        <li class="cartaz cartaz--${FUNDOS[c.slug]}" data-modalidades="integrado${c.concomitante ? ' concomitante' : ''}" style="view-transition-name: curso-${c.slug}">
          <div class="cartaz__pessoa">${foto(`pessoas/${c.slug}`, '', { sizes: '(min-width: 1200px) 25vw, (min-width: 576px) 50vw, 60vw' })}</div>
          <div class="cartaz__texto"><h2>${c.nome}</h2><p>${c.resumo}</p>
            <div class="cartaz__modos" data-exemplo>${['integrado', ...(c.concomitante ? ['concomitante'] : [])].filter((m) => !modo || m === modo).map((m) => `<a class="selo selo--${m}" href="~/cursos/tecnico-em-${c.slug}-${m}.html" aria-label="${c.nome}, ${MODALIDADES[m].nome.toLowerCase()}">${icone(m)}${MODALIDADES[m].nome}</a>`)}</div></div>
        </li>`;
export const quando = (e) => { const p = periodo(e); return `${p[0].toUpperCase()}${p.slice(1)}${e.hora ? `, ${e.hora}` : ''}`; };
export const linhaEvento = (e, selos = '') => h`<li class="evento${e.privado && ' evento--privado'}">${e.privado ? quadroData(e.de).replace('class="data', 'class="data data--privada') : quadroData(e.de)}<div><h3>${e.titulo}</h3><p>${quando(e)}</p>${selos && `<p class="evento__selos">${selos}</p>`}</div></li>`;
// miniaturas que abrem a foto ampliada (dialog); sem JavaScript, o link abre a imagem
export const galeria = (itens, classe = '') => h`<ul class="galeria lista-limpa${classe && ` ${classe}`}" data-galeria>${itens.map(({ foto: f, alt, nome, tipo }) => h`<li${tipo && ` data-tipo="${tipo}"`}><a href="~/assets/img/${tamanhos(f).at(-1).rel}" data-legenda="${nome || alt}">${foto(f, alt, { sizes: '(min-width: 992px) 40vw, 100vw' })}${nome && `<span class="galeria__nome">${nome}</span>`}</a></li>`)}</ul>`;
export const janela = (id, titulo, corpo, { mais = '', form = '' } = {}) => h`<dialog class="janela" id="${id}" aria-labelledby="${id}-titulo"${mais && ` ${mais}`}>${form && `<form ${form}>`}<div class="janela__cabeca"><h2 id="${id}-titulo">${titulo}</h2><button class="botao botao--fantasma botao--icone" type="button" data-fecha aria-label="Fechar">${icone('x-lg')}</button></div>${corpo}${form && '</form>'}</dialog>`;
export const atributo = (v) => String(v).replaceAll('&', '&amp;').replaceAll('"', '&quot;');
export const tabela = (legenda, colunas, linhas) => h`<table class="tabela tabela--blocos"><caption class="visually-hidden">${legenda}</caption><thead><tr>${colunas.map((c) => `<th scope="col">${c || '<span class="visually-hidden">Ações</span>'}</th>`)}</tr></thead><tbody>
${linhas.map(({ dados = {}, celulas, acoes }) => h`<tr data-item${Object.entries(dados).map(([k, v]) => ` data-${k}="${atributo(v)}"`)}><th scope="row">${celulas[0]}</th>${celulas.slice(1).map((c, i) => `<td data-rotulo="${colunas[i + 1]}">${c}</td>`)}<td class="tabela__acoes"><div>${acoes}</div></td></tr>
`)}</tbody></table>`;
export const envio = (tipos, titulo, regra, mais = '') => h`<label class="envio"><input class="visually-hidden" type="file" multiple accept="${tipos}"${mais && ` ${mais}`}>${icone('cloud-arrow-up')}<strong>${titulo}</strong><span class="campo__dica">${regra}</span></label><div role="alert" data-erros-envio></div>`;
export const escolha = (nome, legenda, opcoes) => h`<fieldset class="escolha"><legend>${legenda}</legend>${opcoes.map(([v, t, menor, ic, marcado, classe = '']) => `<label class="escolha__item${classe && ` ${classe}`}">${icone(ic)}<input type="radio" name="${nome}" value="${v}"${marcado ? ' checked' : ''}><strong>${t}</strong><small>${menor}</small></label>`)}</fieldset>`;
// dados do calendário lidos pelo calendario.js; a lista em HTML fica para quem está sem JavaScript
export const dadosCalendario = (eventos) => `<script type="application/json" data-eventos>${JSON.stringify({ tipos: TIPOS, eventos })}</script>`;
// os ícones que o calendário só usa pelo JavaScript
export const ICONES_CAL = ['chevron-left', 'chevron-right', 'calendar-x', 'lock-fill', 'globe2', 'x-lg', ...new Set(Object.values(TIPOS).map((t) => t.icone))];
