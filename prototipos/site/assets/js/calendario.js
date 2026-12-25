/* CIMOL: calendário em mês ou em lista, com filtro por tipo e por visibilidade.
   Os eventos vêm num <script type="application/json" data-eventos> dentro da caixa; no portal, da rota do calendário (issue 19). */
(() => {
  'use strict';

  const { $, $$, icone, hoje, dia } = window.CIMOL;
  const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const iso = (a, m, d) => new Date(Date.UTC(a, m, d)).toISOString().slice(0, 10);
  const extenso = (s, ano = true) => { const [a, m, d] = s.split('-').map(Number); return `${d === 1 ? '1º' : d} de ${MESES[m - 1].toLowerCase()}${ano ? ` de ${a}` : ''}`; };
  const periodo = (e) => (e.de === e.ate ? extenso(e.de) : `de ${e.de.slice(0, 7) === e.ate.slice(0, 7) ? Number(e.de.slice(8)) : extenso(e.de, e.de.slice(0, 4) !== e.ate.slice(0, 4))} a ${extenso(e.ate)}`);
  const selo = (tipos, e) => `<span class="selo selo--categoria" data-cor="${tipos[e.tipo].cor}">${icone(tipos[e.tipo].icone)}${tipos[e.tipo].nome}</span>`;
  const visivel = (e) => (e.privado ? `<span class="selo selo--privado">${icone('lock-fill')}Só para a equipe</span>` : '');

  $$('[data-calendario]').forEach((caixa) => {
    const { tipos, eventos } = JSON.parse($('[data-eventos]', caixa).textContent);
    const compacto = caixa.dataset.calendario === 'compacto'; const filtros = caixa.closest('main').querySelector('[data-filtros-calendario]');
    const agora = iso(...(() => { const d = new Date(hoje()); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; })());
    /* começa no mês do próximo evento público, ou no mês fixado pela tela */
    const primeiro = caixa.dataset.mes || (eventos.find((e) => e.ate >= agora && e.ate.slice(0, 4) === '2027') || eventos[0]).ate.slice(0, 7);
    let [ano, mes] = primeiro.split('-').map(Number); mes -= 1;
    const minimo = eventos[0].de.slice(0, 7); const maximo = eventos.reduce((m, e) => (e.ate > m ? e.ate : m), '').slice(0, 7);
    const corpo = document.createElement('div'); corpo.className = 'calendario__corpo'; caixa.append(corpo); $('.calendario__lista', caixa)?.remove();

    const escolhidos = () => {
      const tipo = filtros && $('[name="tipo"]', filtros)?.value; const quem = filtros && $('[name="visibilidade"]:checked', filtros)?.value;
      return eventos.filter((e) => (!tipo || e.tipo === tipo) && (!quem || (quem === 'privado') === !!e.privado));
    };
    const linha = (e) => {
      const [, m, d] = e.de.split('-').map(Number);
      return `<li class="evento${e.privado ? ' evento--privado' : ''}"${e.exemplo ? ' data-exemplo' : ''}><time class="data${e.privado ? ' data--privada' : ''}" datetime="${e.de}"><span class="data__dia">${d}</span><span class="data__mes">${MESES[m - 1].slice(0, 3).toLowerCase()}</span></time><div><h3><button type="button" class="evento__abre" data-evento="${eventos.indexOf(e)}">${e.titulo}</button></h3><p>${e.de === e.ate ? '' : `${periodo(e)[0].toUpperCase()}${periodo(e).slice(1)}. `}${e.hora ? `${e.hora}. ` : ''}${e.detalhe}</p>${compacto ? '' : `<p class="evento__selos">${selo(tipos, e)}${visivel(e)}</p>`}</div></li>`;
    };
    const noMes = (lista) => { const de = iso(ano, mes, 1); const ate = iso(ano, mes + 1, 0); return lista.filter((e) => e.ate >= de && e.de <= ate); };
    const nada = () => `<div class="vazio">${icone('calendar-x')}<h3>Nada marcado</h3><p>${filtros ? 'Nenhum evento com estes filtros. Mude o tipo ou o mês.' : 'Este mês não tem data pública. Veja o mês seguinte.'}</p></div>`;

    const grade = (lista) => {
      const inicio = new Date(Date.UTC(ano, mes, 1)).getUTCDay(); const total = new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate(); const linhas = Math.ceil((inicio + total) / 7);
      let html = '';
      for (let l = 0; l < linhas; l += 1) {
        html += '<tr>';
        for (let c = 0; c < 7; c += 1) {
          const n = l * 7 + c - inicio + 1; const fora = n < 1 || n > total; const data = iso(ano, mes, n); const doDia = fora ? [] : lista.filter((e) => e.de <= data && e.ate >= data);
          const fichas = doDia.slice(0, 3).map((e) => `<button type="button" class="ficha${e.privado ? ' ficha--privada' : ''}${e.de !== data && c > 0 && n > 1 ? ' ficha--segue' : ''}${e.ate !== data && c < 6 ? ' ficha--continua' : ''}" data-cor="${tipos[e.tipo].cor}" data-evento="${eventos.indexOf(e)}">${icone(e.privado ? 'lock-fill' : tipos[e.tipo].icone)}<span>${e.titulo}</span></button>`).join('');
          html += fora ? '<td class="dia dia--fora"></td>' : `<td class="dia${data === agora ? ' dia--hoje' : ''}${doDia.length ? ` dia--cheio${doDia.every((e) => e.privado) ? ' dia--privado' : ''}` : ''}"${data === agora ? ' aria-current="date"' : ''}>${doDia.length ? `<button type="button" class="dia__numero" data-dia="${data}" aria-label="${extenso(data, false)}: ${doDia.map((e) => e.titulo).join(', ')}">${n}</button><span class="dia__pontos" aria-hidden="true">${doDia.slice(0, 3).map((e) => `<i data-cor="${tipos[e.tipo].cor}"></i>`).join('')}</span>` : `<span class="dia__numero">${n}</span>`}${compacto ? '' : fichas}</td>`;
        }
        html += '</tr>';
      }
      return `<table class="mes"><caption class="visually-hidden">${MESES[mes]} de ${ano}</caption><thead><tr>${SEMANA.map((s) => `<th scope="col"><abbr title="${s}">${s.slice(0, 3)}</abbr></th>`).join('')}</tr></thead><tbody>${html}</tbody></table>`;
    };

    const titulo = compacto ? 'h3' : 'h2'; // na Início o calendário já fica dentro de uma seção com h2
    const desenha = (sentido = 0) => {
      const lista = escolhidos(); const vista = filtros && $('[name="vista"]:checked', filtros)?.value === 'lista' ? 'lista' : 'mes'; const chave = `${ano}-${String(mes + 1).padStart(2, '0')}`; const doMes = noMes(lista);
      caixa.dataset.vista = vista;
      if (vista === 'lista') {
        const futuros = lista.filter((e) => e.ate >= `${ano}-01-01`); const meses = [...new Set(futuros.map((e) => (e.de < `${ano}-01-01` ? `${ano}-01` : e.de.slice(0, 7))))];
        corpo.innerHTML = meses.length ? meses.map((m) => `<section class="calendario__mes"><h2>${MESES[+m.slice(5) - 1]}</h2><ol class="calendario__lista lista-limpa">${futuros.filter((e) => (e.de < `${ano}-01-01` ? `${ano}-01` : e.de.slice(0, 7)) === m).map(linha).join('')}</ol></section>`).join('') : nada();
        return;
      }
      corpo.innerHTML = `<div class="calendario__grade"><div class="calendario__cabeca"><button type="button" class="botao botao--fantasma botao--icone" data-mes="-1" aria-label="Mês anterior"${chave <= minimo ? ' disabled' : ''}>${icone('chevron-left')}</button><${titulo} aria-live="polite">${MESES[mes]} de ${ano}</${titulo}><button type="button" class="botao botao--fantasma botao--icone" data-mes="1" aria-label="Próximo mês"${chave >= maximo ? ' disabled' : ''}>${icone('chevron-right')}</button></div><div class="calendario__desliza" style="--sentido:${sentido}">${grade(lista)}</div></div>
        <div class="calendario__desliza" style="--sentido:${sentido}">${doMes.length ? `<ol class="calendario__lista lista-limpa">${doMes.map(linha).join('')}</ol>` : nada()}</div>`;
    };

    caixa.addEventListener('click', (e) => {
      const m = e.target.closest('[data-mes]:not([data-calendario])');
      if (m) { const n = Number(m.dataset.mes); mes += n; if (mes < 0) { mes = 11; ano -= 1; } if (mes > 11) { mes = 0; ano += 1; } desenha(n); $(`[data-mes="${n}"]:not(:disabled)`, corpo)?.focus(); return; }
      const alvo = e.target.closest('[data-evento], [data-dia]');
      if (!alvo) return;
      const lista = alvo.dataset.dia ? escolhidos().filter((x) => x.de <= alvo.dataset.dia && x.ate >= alvo.dataset.dia) : [eventos[alvo.dataset.evento]];
      abre(lista, alvo.dataset.dia);
    });
    const janela = document.createElement('dialog'); janela.className = 'janela'; janela.setAttribute('aria-labelledby', 'janela-evento'); document.body.append(janela);
    const abre = (lista, data) => {
      janela.innerHTML = `<div class="janela__cabeca"><h2 id="janela-evento">${lista.length > 1 ? extenso(data) : lista[0].titulo}</h2><button class="botao botao--fantasma botao--icone" type="button" data-fecha aria-label="Fechar">${icone('x-lg')}</button></div><div class="janela__corpo">${lista.map((e) => `<div class="detalhe-evento">${lista.length > 1 ? `<h3>${e.titulo}</h3>` : ''}<p class="detalhe-evento__quando">${periodo(e)[0].toUpperCase()}${periodo(e).slice(1)}${e.hora ? `, ${e.hora}` : ''}</p><p>${e.detalhe}</p><p class="evento__selos">${selo(tipos, e)}${visivel(e) || `<span class="selo selo--publico">${icone('globe2')}Público</span>`}</p></div>`).join('')}</div>`;
      janela.showModal();
    };
    filtros?.addEventListener('change', () => desenha());
    desenha();
  });
})();
