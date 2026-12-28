/* CIMOL: painel /admin. Nada é gravado: cada ação responde na tela como vai responder no portal (issues 14 a 21). */
(() => {
  'use strict';

  const { $, $$, icone, avisa, guardaRecado, semAcento, visor } = window.CIMOL;
  const pedido = new URLSearchParams(location.search).get('id');
  const cria = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const limpo = (s) => { const d = document.createElement('div'); d.textContent = s ?? ''; return d.innerHTML.replaceAll('"', '&quot;'); };
  const slug = (s) => semAcento(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const aviso = (tipo, html) => `<div class="aviso aviso--${tipo}">${icone(tipo === 'erro' ? 'exclamation-circle-fill' : 'check-circle-fill')}<div>${html}</div></div>`;
  const conta = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  /* guarda e lê sem quebrar quando o navegador bloqueia o armazenamento de arquivos locais */
  const memoria = (chave, valor) => { try { if (valor === undefined) return JSON.parse(localStorage.getItem(chave)); localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* segue sem guardar */ } return null; };
  /* erro que só aparece na hora de salvar (e-mail repetido, choque de horário): vale até a pessoa mexer no campo */
  const erra = (campo, frase) => {
    const caixa = campo.closest('.campo'); const texto = $('.campo__erro span', caixa); const padrao = texto.textContent;
    texto.textContent = frase; caixa.classList.add('campo--erro'); campo.setAttribute('aria-invalid', 'true'); campo.focus();
    campo.addEventListener('input', () => { texto.textContent = padrao; caixa.classList.remove('campo--erro'); campo.setAttribute('aria-invalid', 'false'); }, { once: true });
  };

  /* ---------------------------------------------------------- editar.html?id=: preenche a tela com o registro pedido */
  const banco = $('[data-registros]') && JSON.parse($('[data-registros]').textContent);
  const registro = banco && (banco[pedido] || Object.values(banco)[0]);
  if (registro) {
    Object.entries(registro).forEach(([k, v]) => {
      $$(`[name="${k}"]`).forEach((el) => { if (el.type === 'radio') el.checked = el.value === String(v); else if (el.type === 'checkbox') el.checked = !!v; else el.value = v; });
      $$(`[data-campo="${k}"]`).forEach((el) => { el.innerHTML = v; });
      $$(`[data-mostra="${k}"]`).forEach((el) => { el.textContent = v; });
      $$(`[data-link="${k}"]`).forEach((el) => { el.hidden = !v; if (v) el.href = v; });
    });
  }

  /* ---------------------------------------------------------- excluir: uma janela só, com o nome do que vai sair */
  const janelaExcluir = $('#excluir'); let alvo;
  document.addEventListener('click', (e) => {
    const botao = e.target.closest('[data-exclui]');
    if (botao) {
      alvo = botao; const { exclui, bloqueio } = botao.dataset;
      $('h2', janelaExcluir).textContent = bloqueio ? 'Não dá para excluir' : 'Excluir?';
      $('[data-excluir-texto]', janelaExcluir).innerHTML = bloqueio ? limpo(bloqueio) : `Você vai excluir <strong>${limpo(exclui)}</strong>. Não dá para desfazer.`;
      $('[data-confirma]', janelaExcluir).hidden = !!bloqueio; $('.janela__pe [data-fecha]', janelaExcluir).textContent = bloqueio ? 'Entendi' : 'Cancelar';
      janelaExcluir.showModal();
    }
    if (e.target.closest('[data-confirma]')) {
      const nome = alvo.dataset.exclui; const frase = `Excluído: ${nome}.`; janelaExcluir.close();
      if (alvo.dataset.depois) { guardaRecado(frase); location.href = alvo.dataset.depois; return; }
      const linha = alvo.closest('[data-item]'); const lista = linha.closest('[data-lista]');
      linha.classList.add('some'); setTimeout(() => { linha.remove(); lista?.dispatchEvent(new Event('cimol:mudou')); }, 280); avisa(frase);
    }
  });

  /* ---------------------------------------------------------- liga e desliga na própria lista */
  document.addEventListener('change', (e) => {
    const chave = e.target.closest('[data-liga]');
    if (!chave) return;
    const [sim, nao] = chave.dataset.frases.split('|'); $('[data-estado-texto]', chave.closest('label')).textContent = chave.checked ? 'Sim' : 'Não';
    const linha = chave.closest('[data-item]'); if ('ligado' in linha.dataset) linha.dataset.ligado = chave.checked ? 'sim' : 'nao';
    avisa(`${chave.dataset.liga} ${chave.checked ? sim : nao}.`);
  });
  document.addEventListener('click', (e) => {
    const botao = e.target.closest('[data-troca-visivel]');
    if (!botao) return;
    const linha = botao.closest('[data-item]'); const novo = linha.dataset.visivel === 'publico' ? 'privado' : 'publico'; linha.dataset.visivel = novo;
    $('.selo', botao).replaceWith($(`template[data-selo="${novo}"]`).content.cloneNode(true)); $('.data', linha).classList.toggle('data--privada', novo === 'privado');
    avisa(`${botao.dataset.trocaVisivel}: ${novo === 'privado' ? 'só a equipe vê' : 'todos veem no site'}.`);
  });

  /* ---------------------------------------------------------- endereço da página, escrito a partir do nome */
  $$('[data-endereco]').forEach((el) => { const campo = $(`[name="${el.dataset.endereco}"]`); const pinta = () => { el.textContent = slug(campo.value) || '…'; }; campo.addEventListener('input', pinta); pinta(); });
  $$('[data-copia]').forEach((el) => { const pinta = () => { el.textContent = $(`[name="${el.dataset.copia}"]:checked`).value; }; $$(`[name="${el.dataset.copia}"]`).forEach((c) => c.addEventListener('change', pinta)); pinta(); });

  /* ---------------------------------------------------------- um botão só, que diz o que vai acontecer: publicar, salvar ou guardar o rascunho */
  const publicar = $('[data-botao-publicar]');
  if (publicar) {
    const form = publicar.closest('form'); const publicado = form.dataset.recado; const eraPublicado = registro?.status === 'publicado';
    const pinta = () => { const rascunho = $('[name="status"]:checked', form).value === 'rascunho'; publicar.textContent = rascunho ? 'Salvar rascunho' : eraPublicado ? 'Salvar' : 'Publicar'; form.dataset.recado = rascunho ? form.dataset.recadoRascunho : eraPublicado ? 'Mudanças salvas.' : publicado; };
    $$('[name="status"]', form).forEach((r) => r.addEventListener('change', pinta)); pinta();
  }

  /* ---------------------------------------------------------- editor de texto
     ponytail: usa document.execCommand, antigo mas presente em todos os navegadores; no portal entra um editor pronto (Quill, por exemplo) */
  $$('[data-editor]').forEach((caixa) => {
    const area = $('.editor__texto', caixa); const campo = caixa.closest('.campo'); const janela = $('#link'); let marcado;
    const comando = (c, valor) => { area.focus(); document.execCommand(c, false, valor); };
    const estado = () => $$('[data-comando]', caixa).forEach((b) => { const c = b.dataset.comando; if (/^(bold|italic|insert)/.test(c)) b.setAttribute('aria-pressed', String(document.queryCommandState(c))); });
    document.addEventListener('selectionchange', () => { if (area.contains(document.getSelection().anchorNode)) estado(); });
    $('.editor__barra', caixa).addEventListener('mousedown', (e) => e.preventDefault());
    $('.editor__barra', caixa).addEventListener('click', (e) => {
      const c = e.target.closest('[data-comando]')?.dataset.comando;
      if (!c) return;
      if (c === 'link') { const s = document.getSelection(); marcado = s.rangeCount && area.contains(s.anchorNode) ? s.getRangeAt(0) : null; janela.showModal(); return; }
      const [nome, bloco] = c.split(':');
      comando(nome, bloco && (document.queryCommandValue('formatBlock') === bloco ? 'p' : bloco)); estado();
    });
    $('[data-form-link]')?.addEventListener('cimol:enviar', (e) => {
      const campoLink = $('[name="endereco"]', e.target); janela.close(); area.focus();
      if (marcado) { const s = document.getSelection(); s.removeAllRanges(); s.addRange(marcado); }
      if (document.getSelection().isCollapsed) comando('insertHTML', `<a href="${limpo(campoLink.value)}">${limpo(campoLink.value)}</a>`); else comando('createLink', campoLink.value);
      campoLink.value = '';
    });
    /* colar traz só o texto: o visual da página não depende do Word */
    area.addEventListener('paste', (e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain')); });
    area.addEventListener('input', () => campo.classList.remove('campo--erro'));
    caixa.closest('form').addEventListener('cimol:enviar', (e) => { if (area.textContent.trim()) return; e.preventDefault(); campo.classList.add('campo--erro'); area.focus(); });
  });

  /* ---------------------------------------------------------- arquivos: escolher, soltar e conferir tipo e tamanho */
  const MB = 1048576;
  const recebe = (caixa, { tipos, limite, frase, chega }) => {
    const envio = $('.envio', caixa); const entrada = $('input', envio); const erros = $('[data-erros-envio]', caixa);
    const confere = (arquivos) => {
      const ruins = [...arquivos].map((a) => [a.name, !tipos.test(a.name) ? frase : a.size > limite * MB ? `tem ${(a.size / MB).toFixed(1).replace('.', ',')} MB; o limite é ${limite} MB` : '']).filter(([, r]) => r);
      erros.innerHTML = ruins.length ? aviso('erro', ruins.map(([n, r]) => `<strong>${limpo(n)}</strong> ${r}.`).join('<br>')) : '';
      chega([...arquivos].filter((a) => !ruins.some(([n]) => n === a.name))); entrada.value = '';
    };
    entrada.addEventListener('change', () => confere(entrada.files));
    ['dragover', 'dragleave', 'drop'].forEach((t) => envio.addEventListener(t, (e) => { e.preventDefault(); envio.classList.toggle('envio--sobre', t === 'dragover'); if (t === 'drop') confere(e.dataTransfer.files); }));
  };
  /* muda a ordem arrastando pela alça; as setas fazem o mesmo para o teclado e o toque */
  const ordena = (lista, item, depois) => {
    let pego;
    lista.addEventListener('dragstart', (e) => { pego = e.target.closest(item); if (!pego) return; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setDragImage(pego, 20, 20); setTimeout(() => pego?.classList.add('arrastando')); });
    lista.addEventListener('dragover', (e) => {
      const outro = e.target.closest(item);
      if (!pego || !lista.contains(pego)) return;
      e.preventDefault();
      if (!outro || outro === pego || outro.parentNode !== pego.parentNode) return;
      const itens = [...outro.parentNode.children]; outro[itens.indexOf(pego) < itens.indexOf(outro) ? 'after' : 'before'](pego);
    });
    lista.addEventListener('dragend', () => { pego?.classList.remove('arrastando'); pego = null; depois(); });
    lista.addEventListener('click', (e) => {
      const seta = e.target.closest('[data-move]'); if (!seta) return;
      const li = seta.closest(item); const vizinho = seta.dataset.move === '-1' ? li.previousElementSibling : li.nextElementSibling;
      if (!vizinho) return;
      vizinho[seta.dataset.move === '-1' ? 'before' : 'after'](li); depois(); (seta.disabled ? $(`[data-move="${-seta.dataset.move}"]`, li) : seta).focus();
    });
  };
  const pontas = (lista) => [...lista.children].forEach((li, i, t) => $$('[data-move]', li).forEach((b) => { b.disabled = b.dataset.move === '-1' ? i === 0 : i === t.length - 1; }));

  /* fotos da notícia: a primeira vira capa quando nenhuma foi escolhida (RN-NOT-02) */
  $$('[data-galeria]').forEach((caixa) => {
    const lista = $('[data-fotos]', caixa);
    const arruma = () => {
      if (lista.children.length && !$('[name="capa"]:checked', lista)) $('[name="capa"]', lista).checked = true;
      [...lista.children].forEach((li) => li.classList.toggle('foto-enviada--capa', $('[name="capa"]', li).checked)); pontas(lista); $('[data-fotos-dica]', caixa).hidden = !lista.children.length;
    };
    const poe = ({ src, legenda = '', capa = false }) => lista.append(cria(`<li class="foto-enviada"><div class="foto-enviada__quadro"><img src="${src}" alt=""><span class="foto-enviada__pega" draggable="true" title="Arrastar">${icone('grip-vertical')}</span><label class="foto-enviada__capa"><input type="radio" name="capa"${capa ? ' checked' : ''}>${icone('star-fill')}Capa</label></div>
      <input class="entrada" type="text" value="${limpo(legenda)}" placeholder="Legenda" aria-label="Legenda da foto"><div class="foto-enviada__acoes"><button class="botao botao--fantasma botao--icone" type="button" data-move="-1" aria-label="Mover para trás">${icone('arrow-left')}</button><button class="botao botao--fantasma botao--icone" type="button" data-move="1" aria-label="Mover para a frente">${icone('arrow-right')}</button><button class="botao botao--fantasma botao--icone botao--excluir" type="button" data-tira aria-label="Tirar a foto">${icone('trash')}</button></div></li>`));
    recebe(caixa, { tipos: /\.(jpe?g|png|webp)$/i, limite: 5, frase: 'não é JPG, PNG nem WEBP', chega: (arquivos) => { arquivos.forEach((a) => poe({ src: URL.createObjectURL(a) })); arruma(); } });
    lista.addEventListener('change', arruma); lista.addEventListener('click', (e) => { if (e.target.closest('[data-tira]')) { e.target.closest('li').remove(); arruma(); } });
    ordena(lista, '.foto-enviada', arruma); (registro?.fotos || []).forEach(poe); arruma();
  });

  /* anexos do comunicado: documento só é publicado com arquivo (issue 21) */
  $$('[data-anexos]').forEach((caixa) => {
    const lista = $('[data-lista-anexos]', caixa); const DE = { pdf: 'file-earmark-pdf', docx: 'file-earmark-word', xlsx: 'file-earmark-excel' };
    const poe = ({ nome, tamanho }) => lista.append(cria(`<li>${icone(DE[nome.split('.').pop().toLowerCase()])}<span><strong>${limpo(nome)}</strong><small>${tamanho}</small></span><button class="botao botao--fantasma botao--icone botao--excluir" type="button" data-tira aria-label="Tirar ${limpo(nome)}">${icone('trash')}</button></li>`));
    const tamanho = (n) => (n >= MB ? `${(n / MB).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
    recebe(caixa, { tipos: /\.(pdf|docx|xlsx)$/i, limite: 10, frase: 'não é PDF, DOCX nem XLSX', chega: (arquivos) => arquivos.forEach((a) => poe({ nome: a.name, tamanho: tamanho(a.size) })) });
    lista.addEventListener('click', (e) => e.target.closest('[data-tira]') && e.target.closest('li').remove());
    (registro?.anexos || []).forEach(poe);
    caixa.closest('form').addEventListener('cimol:enviar', (e) => {
      const falta = $('[name="tipo"]:checked').value === 'Documento' && $('[name="status"]:checked').value === 'publicado' && !lista.children.length;
      if (!falta || e.defaultPrevented) return;
      e.preventDefault(); $('[data-erros-envio]', caixa).innerHTML = aviso('erro', '<strong>Falta o arquivo.</strong> Um documento só pode ser publicado com pelo menos um arquivo.'); caixa.scrollIntoView({ block: 'center' }); $('.envio input', caixa).focus();
    });
  });

  /* ---------------------------------------------------------- calendário: dia inteiro, datas e quem vê */
  const evento = $('[data-form-evento]');
  if (evento) {
    const sugestao = JSON.parse(evento.dataset.sugestao); const c = (n) => $(`[name="${n}"]`, evento); const dica = $('[data-dica-visivel]', evento); let escolheu = !!registro;
    const horas = () => { $('[data-horas]', evento).hidden = c('dia_inteiro').checked; };
    c('dia_inteiro').addEventListener('change', horas); horas();
    const datas = () => { c('data_fim').min = c('data_inicio').value; }; c('data_inicio').addEventListener('input', datas); datas();
    /* cada tipo já vem com uma sugestão; quem decide é a pessoa, e a escolha dela não é trocada depois */
    c('tipo').addEventListener('change', () => { if (escolheu || !c('tipo').value) return; const privado = !!sugestao[c('tipo').value]; $(`[name="visibilidade"][value="${privado ? 'privado' : 'publico'}"]`, evento).checked = true; dica.textContent = `Sugestão para ${c('tipo').selectedOptions[0].textContent}. Você pode mudar.`; });
    $$('[name="visibilidade"]', evento).forEach((r) => r.addEventListener('change', () => { escolheu = true; dica.textContent = ''; }));
    evento.addEventListener('cimol:enviar', (e) => { const mesmoDia = !c('data_fim').value || c('data_fim').value === c('data_inicio').value; if (!c('dia_inteiro').checked && mesmoDia && c('hora_inicio').value && c('hora_fim').value && c('hora_fim').value <= c('hora_inicio').value) { e.preventDefault(); erra(c('hora_fim'), 'O fim precisa ser depois do início.'); } });
  }

  /* ---------------------------------------------------------- contatos: abrir marca como lida (RN-CNT-02), aqui guardado no navegador */
  const lidas = new Set(memoria('lidas') || []); const abertas = new Set(memoria('naoLidas') || []);
  const pagina = $('[data-aberta]');
  if (pagina) {
    const id = pagina.dataset.aberta; lidas.add(id); abertas.delete(id); memoria('lidas', [...lidas]); memoria('naoLidas', [...abertas]);
    $('[data-respondida]').addEventListener('click', (e) => { const b = e.currentTarget; const sim = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(sim)); $('span', b).textContent = sim ? 'Respondida' : 'Marcar como respondida'; });
    $('[data-nao-lida]').addEventListener('click', () => { lidas.delete(id); abertas.add(id); memoria('lidas', [...lidas]); memoria('naoLidas', [...abertas]); guardaRecado('Mensagem marcada como não lida.'); location.href = 'index.html'; });
  }
  $$('[data-mensagem]').forEach((li) => { const id = li.dataset.mensagem; if (lidas.has(id)) li.dataset.lida = 'sim'; if (abertas.has(id)) li.dataset.lida = 'nao'; li.classList.toggle('mensagem--nova', li.dataset.lida === 'nao'); });
  {
    const selo = $('[data-nao-lidas]'); const quadro = $('[data-luz-mensagens]'); const total = Number($('[data-quantas]').textContent);
    /* no protótipo, as três primeiras mensagens nascem sem ler */
    const faltam = Math.max(0, total - [...lidas].filter((x) => Number(x) <= total).length + [...abertas].filter((x) => Number(x) > total).length);
    $('[data-quantas]').textContent = faltam; selo.hidden = !faltam;
    if (quadro) { quadro.dataset.estado = faltam ? 'amarelo' : 'verde'; visor($('[data-digitos]', quadro), faltam, 2); $('[data-frase]', quadro).textContent = faltam ? (faltam === 1 ? 'mensagem para ler' : 'mensagens para ler') : 'Tudo lido'; }
    $$('[data-lista]').forEach((l) => l.dispatchEvent(new Event('cimol:mudou')));
  }

  /* ---------------------------------------------------------- categorias: criar e editar no mesmo formulário */
  const formCategoria = $('[data-form-categoria]');
  if (formCategoria) {
    const nome = $('[name="nome"]', formCategoria); const corpo = $('[data-categorias] tbody'); const previa = $('[data-previa]'); let linha = null;
    const cor = () => $('[name="cor"]:checked', formCategoria).value;
    const pinta = () => { previa.textContent = nome.value.trim() || 'Nome da categoria'; previa.dataset.cor = cor(); };
    const modo = (tr) => { linha = tr; $('[data-titulo-categoria]').textContent = tr ? 'Editar categoria' : 'Nova categoria'; $('[data-botao-categoria]').textContent = tr ? 'Salvar' : 'Criar a categoria'; $('[data-cancela-categoria]').hidden = !tr; nome.value = tr ? $('.selo', tr).textContent : ''; $(`[name="cor"][value="${tr ? tr.dataset.corNome : 'azul'}"]`, formCategoria).checked = true; pinta(); };
    formCategoria.addEventListener('input', pinta);
    corpo.addEventListener('click', (e) => { const b = e.target.closest('[data-edita-categoria]'); if (b) { modo(b.closest('tr')); nome.focus(); } });
    $('[data-cancela-categoria]').addEventListener('click', () => modo(null));
    formCategoria.addEventListener('cimol:enviar', (e) => {
      const valor = nome.value.trim(); const chave = slug(valor); const repetida = $$('tr', corpo).some((tr) => tr !== linha && tr.dataset.categoriaSlug === chave);
      if (repetida) { e.preventDefault(); erra(nome, 'Já existe uma categoria com esse nome.'); return; }
      const nova = !linha; const tr = linha || $('[data-linha-categoria]').content.querySelector('tr').cloneNode(true);
      tr.dataset.categoriaSlug = chave; tr.dataset.corNome = cor(); const selo = $('.selo', tr); selo.textContent = valor; selo.dataset.cor = cor(); $('code', tr).textContent = `/noticias?categoria=${chave}`;
      $('[data-exclui]', tr).dataset.exclui = valor; $('[data-exclui]', tr).setAttribute('aria-label', `Excluir ${valor}`); $('[data-edita-categoria]', tr).setAttribute('aria-label', `Editar ${valor}`);
      if (nova) corpo.append(tr); avisa(nova ? 'Categoria criada.' : 'Categoria salva.'); modo(null);
    });
  }

  /* ---------------------------------------------------------- grade do curso: disciplinas por ano ou semestre */
  const grade = $('[data-grade]');
  if (grade) {
    const janela = $('#disciplina'); const form = $('[data-form-disciplina]'); const c = (n) => $(`[name="${n}"]`, form); let etapa; let aberta;
    const integrado = registro.modalidade === 'integrado'; $('[data-so-integrado]').hidden = !integrado; $('[data-legenda-partes]').hidden = !integrado; grade.classList.toggle('grade-curso--partes', integrado);
    $('[data-selo-modo]').append($(`template[data-modo="${registro.modalidade}"]`).content.cloneNode(true));
    const linha = ([codigo, nome, ch, ementa, parte]) => { const li = cria(`<li class="${parte}"><span class="disciplinas__pega" draggable="true" title="Arrastar">${icone('grip-vertical')}</span><div><strong></strong><small></small></div><div class="disciplinas__fim"><span class="disciplinas__horas"></span><button class="botao botao--fantasma botao--icone" type="button" data-move="-1">${icone('arrow-up')}</button><button class="botao botao--fantasma botao--icone" type="button" data-move="1">${icone('arrow-down')}</button><button class="botao botao--fantasma botao--icone" type="button" data-edita>${icone('pencil')}</button><button class="botao botao--fantasma botao--icone botao--excluir" type="button" data-tira>${icone('trash')}</button></div></li>`); return escreve(li, [codigo, nome, ch, ementa, parte]); };
    const escreve = (li, d) => {
      const [codigo, nome, ch, ementa, parte] = d; li.dados = d; li.className = parte; $('strong', li).textContent = nome; $('small', li).textContent = [codigo, ementa].filter(Boolean).join(': '); $('.disciplinas__horas', li).textContent = `${ch} h`;
      [['[data-move="-1"]', 'Subir'], ['[data-move="1"]', 'Descer'], ['[data-edita]', 'Editar'], ['[data-tira]', 'Tirar']].forEach(([s, v]) => $(s, li).setAttribute('aria-label', `${v} ${nome}`)); return li;
    };
    const soma = () => {
      let total = 0;
      $$('.disciplinas', grade).forEach((ol) => { const itens = [...ol.children].filter((li) => li.dados); const horas = itens.reduce((s, li) => s + Number(li.dados[2]), 0); total += horas; $('.quadro__horas', ol.closest('.quadro')).textContent = `${horas.toLocaleString('pt-BR')} h`; pontas(ol); $('.disciplinas__vazia', ol)?.remove(); if (!itens.length) ol.append(cria('<li class="disciplinas__vazia">Nenhuma disciplina ainda.</li>')); });
      visor($('[data-total]'), total, 4); $('[data-total-voz]').textContent = `${total.toLocaleString('pt-BR')} horas, ${conta($$('.disciplinas > li', grade).filter((li) => li.dados).length, 'disciplina', 'disciplinas')}`;
    };
    registro.etapas.forEach(([nome, itens]) => { const s = cria(`<section class="quadro" aria-label="${nome}"><div class="quadro__cabeca"><h2>${nome}</h2><p class="quadro__horas"></p></div><ol class="disciplinas lista-limpa"></ol><p class="quadro__pe"><button class="botao botao--secundario botao--pequeno" type="button" data-nova>${icone('plus-lg')}Adicionar disciplina</button></p></section>`); $('ol', s).append(...itens.map(linha)); grade.append(s); ordena($('ol', s), 'li', soma); });
    const abre = (ol, li) => { etapa = ol; aberta = li; const [codigo, nome, ch, ementa, parte] = li ? li.dados : ['', '', '', '', 'tecnica']; c('nome').value = nome; c('codigo').value = codigo; c('ch').value = ch; c('ementa').value = ementa; $(`[name="parte"][value="${parte}"]`, form).checked = true; $$('.campo--erro', form).forEach((x) => x.classList.remove('campo--erro')); $('h2', janela).textContent = li ? 'Editar disciplina' : `Nova disciplina no ${$('h2', ol.closest('.quadro')).textContent}`; $('[data-botao-disciplina]').textContent = li ? 'Salvar' : 'Adicionar'; janela.showModal(); };
    grade.addEventListener('click', (e) => { const li = e.target.closest('li'); if (e.target.closest('[data-nova]')) abre($('ol', e.target.closest('.quadro')), null); if (e.target.closest('[data-edita]')) abre(li.parentNode, li); if (e.target.closest('[data-tira]')) { const [, nome] = li.dados; li.remove(); soma(); avisa(`${nome} saiu da grade.`); } });
    form.addEventListener('cimol:enviar', () => { const d = [c('codigo').value.trim(), c('nome').value.trim(), Number(c('ch').value), c('ementa').value.trim(), integrado ? $('[name="parte"]:checked', form).value : 'tecnica']; if (aberta) escreve(aberta, d); else etapa.append(linha(d)); janela.close(); soma(); avisa(aberta ? 'Disciplina salva.' : `${d[1]} entrou na grade.`); });
    soma();
  }

  /* ---------------------------------------------------------- turma: etapas do curso e código montado sozinho */
  const formTurma = $('[data-form-turma]');
  if (formTurma) {
    const c = (n) => $(`[name="${n}"]`, formTurma); let mexeu = !!registro;
    const etapas = () => { const o = c('curso').selectedOptions[0]; if (!o.dataset.etapas) return; const antes = c('etapa').value; c('etapa').innerHTML = o.dataset.etapas.split('|').map((n, i) => `<option value="${i + 1}">${n}</option>`).join(''); c('etapa').value = antes; if (!c('etapa').value) c('etapa').value = '1'; };
    const codigo = () => { const sigla = c('curso').selectedOptions[0].dataset.sigla; if (!mexeu && sigla) c('codigo').value = `${sigla}-${c('etapa').value}${c('letra').value.toUpperCase()}-${c('ano_letivo').value}`; };
    formTurma.addEventListener('input', (e) => { if (e.target === c('codigo')) { mexeu = !!c('codigo').value; return; } if (e.target === c('curso')) etapas(); codigo(); });
    etapas(); codigo(); if (registro) c('etapa').value = registro.etapa;
  }

  /* ---------------------------------------------------------- horários da turma: não deixa duas aulas ao mesmo tempo (RN-HOR-03) */
  const montagem = $('[data-horarios]');
  if (montagem) {
    const DIAS = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']; const janela = $('#aula'); const form = $('[data-form-aula]'); const c = (n) => $(`[name="${n}"]`, form); const choque = $('[data-choque]', form);
    let aulas = registro.aulas.map((a) => ({ ...a })); let aberta = null; let nova = null;
    const min = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; }; const fala = (t) => t.replace(/^0/, '').replace(':', 'h').replace(/h00$/, 'h');
    c('nome').innerHTML = `<option value="">Escolha</option><optgroup label="Curso técnico">${registro.tecnicas.map((n) => `<option>${n}</option>`).join('')}</optgroup>${registro.comuns.length ? `<optgroup label="Ensino Médio">${registro.comuns.map((n) => `<option>${n}</option>`).join('')}</optgroup>` : ''}`;
    const desenha = () => {
      const inicio = Math.min(...aulas.map((a) => min(a.de))); const linha = (t) => Math.round((min(t) - inicio) / 5) + 2; let ultima = 2;
      $$('[data-aulas-dia]', montagem).forEach((ol) => {
        ol.innerHTML = aulas.map((a, i) => [a, i]).filter(([a]) => a.dia === Number(ol.dataset.aulasDia)).sort(([a], [b]) => a.de.localeCompare(b.de)).map(([a, i]) => { ultima = Math.max(ultima, linha(a.ate)); return `<li style="--ini: ${linha(a.de)}; --fim: ${linha(a.ate)}"><button class="montagem__aula${a.tecnica ? ' montagem__aula--tecnica' : ''}${a === nova ? ' montagem__aula--nova' : ''}" type="button" data-abre-aula="${i}"><span>${fala(a.de)} às ${fala(a.ate)}</span><strong>${limpo(a.nome)}</strong><span>${limpo([a.sala, a.prof].filter(Boolean).join(', '))}</span></button></li>`; }).join('');
      });
      montagem.style.setProperty('--ultima', ultima); $('[data-sem-aulas]', montagem).hidden = aulas.length > 0;
    };
    const abre = (a, dia) => {
      aberta = a; choque.innerHTML = ''; $$('.campo--erro', form).forEach((x) => x.classList.remove('campo--erro'));
      /* aula nova começa quando a última do dia termina */
      const doDia = aulas.filter((x) => x.dia === dia).sort((x, y) => x.de.localeCompare(y.de)).at(-1);
      const v = a || { dia, de: doDia?.ate || '07:30', ate: '', nome: '', prof: '', sala: '' };
      ['dia', 'de', 'ate', 'nome', 'prof', 'sala'].forEach((k) => { c(k).value = v[k]; });
      $('h2', janela).textContent = a ? 'Editar aula' : 'Nova aula'; $('[data-botao-aula]').textContent = a ? 'Salvar' : 'Adicionar'; $('[data-tira-aula]').hidden = !a; janela.showModal();
    };
    montagem.addEventListener('click', (e) => { const n = e.target.closest('[data-nova-aula]'); const a = e.target.closest('[data-abre-aula]'); if (n) abre(null, Number(n.dataset.novaAula)); if (a) abre(aulas[a.dataset.abreAula]); });
    $('[data-tira-aula]').addEventListener('click', () => { aulas = aulas.filter((a) => a !== aberta); janela.close(); desenha(); avisa(`${aberta.nome} saiu da ${DIAS[aberta.dia]}.`); });
    form.addEventListener('cimol:enviar', () => {
      const a = { dia: Number(c('dia').value), de: c('de').value, ate: c('ate').value, nome: c('nome').value, prof: c('prof').value.trim(), sala: c('sala').value.trim() }; a.tecnica = registro.tecnicas.includes(a.nome); choque.innerHTML = '';
      if (a.ate <= a.de) { erra(c('ate'), 'O fim precisa ser depois do início.'); return; }
      const bate = aulas.find((x) => x !== aberta && x.dia === a.dia && x.de < a.ate && a.de < x.ate);
      if (bate) { choque.innerHTML = aviso('erro', `<strong>Choque de horário.</strong> Na ${DIAS[a.dia]}, a turma já tem ${limpo(bate.nome)} das ${fala(bate.de)} às ${fala(bate.ate)}.`); c('de').focus(); return; }
      const editando = !!aberta; if (editando) Object.assign(aberta, a); else aulas.push(a); nova = editando ? aberta : a;
      janela.close(); desenha(); nova = null; document.getElementById(`aba-${a.dia}`).click(); avisa(editando ? 'Aula salva.' : `${a.nome} entrou na ${DIAS[a.dia]}.`);
    });
    desenha();
  }

  /* ---------------------------------------------------------- usuários */
  const formUsuario = $('[data-form-usuario]');
  if (formUsuario) {
    const c = (n) => $(`[name="${n}"]`, formUsuario); const existentes = JSON.parse(formUsuario.dataset.existentes);
    const turma = () => { const estudante = $('[name="perfil"]:checked', formUsuario).value === 'Estudante'; $('[data-so-estudante]', formUsuario).hidden = !estudante; c('turma').disabled = !estudante; };
    $$('[name="perfil"]', formUsuario).forEach((r) => r.addEventListener('change', turma)); turma();
    if (registro?.eu) { c('ativo').disabled = true; $('[data-sou-eu]', formUsuario).hidden = false; }
    formUsuario.addEventListener('cimol:enviar', (e) => {
      const repetido = [['email', 'Este e-mail'], ['matricula', 'Esta matrícula']].find(([k]) => { const v = c(k).value.trim().toLowerCase(); return v && existentes[v] && v !== String(registro?.[k] || '').toLowerCase(); });
      if (repetido) { e.preventDefault(); erra(c(repetido[0]), `${repetido[1]} já é de ${existentes[c(repetido[0]).value.trim().toLowerCase()]}.`); }
    });
  }
  const formSenha = $('[data-form-senha]');
  if (formSenha) {
    let dono; document.addEventListener('click', (e) => { const b = e.target.closest('[data-senha]'); if (b) { dono = b.dataset.senha; $('[data-de-quem]').textContent = dono; $('#senha').showModal(); } });
    formSenha.addEventListener('cimol:enviar', () => { $('#senha').close(); formSenha.reset(); avisa(`Senha de ${dono} trocada.`); });
  }

  /* ---------------------------------------------------------- importar estudantes por CSV
     ponytail: separa por ; ou , sem tratar aspas; no portal, quem lê é o str_getcsv do PHP */
  const importa = $('[data-importa]');
  if (importa) {
    const existentes = JSON.parse(importa.dataset.existentes); const turmas = importa.dataset.turmas.split('|'); const passo = $('[data-confere]', importa); const importar = $('[data-importar]', importa); const erros = $('[data-erros-envio]', importa); let bons = 0;
    const le = (texto, nome) => {
      const [topo, ...linhas] = texto.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim()); const sep = topo?.includes(';') ? ';' : ',';
      $('[data-nome-arquivo]', importa).textContent = nome;
      if (semAcento(topo || '').split(sep).map((x) => x.trim()).join() !== 'nome,email,matricula,turma') { passo.hidden = true; erros.innerHTML = aviso('erro', '<strong>As colunas não batem.</strong> A primeira linha precisa ser: nome, email, matricula e turma. Use o modelo do passo 1.'); return; }
      erros.innerHTML = ''; const vistos = new Set();
      const lidas = linhas.map((l) => {
        const [quem = '', email = '', matricula = '', turma = ''] = l.split(sep).map((x) => x.trim()); const [e, m] = [email.toLowerCase(), matricula.toLowerCase()];
        const ruim = !quem ? 'Falta o nome' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'E-mail inválido' : existentes[e] ? 'Este e-mail já tem conta' : m && existentes[m] ? 'Esta matrícula já tem conta' : vistos.has(e) || (m && vistos.has(m)) ? 'Repetido no arquivo' : !turmas.includes(turma) ? 'Esta turma não existe' : '';
        vistos.add(e); if (m) vistos.add(m); return { quem, email, matricula, turma, ruim };
      });
      bons = lidas.filter((x) => !x.ruim).length; const maus = lidas.length - bons;
      $('[data-linhas]', importa).innerHTML = lidas.map((x) => `<tr${x.ruim ? ' data-ruim' : ''}><th scope="row">${limpo(x.quem) || '(vazio)'}</th><td data-rotulo="E-mail">${limpo(x.email)}</td><td data-rotulo="Matrícula">${limpo(x.matricula)}</td><td data-rotulo="Turma">${limpo(x.turma)}</td><td data-rotulo="Situação">${x.ruim || 'Pronto'}</td></tr>`).join('');
      $('[data-resumo]', importa).innerHTML = `<span class="selo selo--sucesso">${icone('check-circle-fill')}${conta(bons, 'pronto', 'prontos')}</span>${maus ? `<span class="selo selo--erro">${icone('exclamation-circle-fill')}${conta(maus, 'com erro', 'com erro')}</span>` : ''}`;
      importar.disabled = !bons; importar.textContent = bons ? `Importar ${conta(bons, 'estudante', 'estudantes')}` : 'Nada para importar'; passo.hidden = false; passo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    const envio = $('.envio', importa); const abre = (a) => { if (a) a.text().then((t) => le(t, a.name)); };
    $('[data-csv]').addEventListener('change', (e) => { abre(e.target.files[0]); e.target.value = ''; });
    ['dragover', 'dragleave', 'drop'].forEach((t) => envio.addEventListener(t, (e) => { e.preventDefault(); envio.classList.toggle('envio--sobre', t === 'dragover'); if (t === 'drop') abre(e.dataTransfer.files[0]); }));
    $('[data-exemplo-csv]').addEventListener('click', (e) => le(e.currentTarget.dataset.exemploCsv, 'exemplo-com-erros.csv'));
    $('[data-modelo]').addEventListener('click', (e) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([`\uFEFF${e.currentTarget.dataset.modelo}`], { type: 'text/csv;charset=utf-8' })); a.download = 'modelo-estudantes.csv'; a.click(); URL.revokeObjectURL(a.href); });
    importar.addEventListener('click', () => { guardaRecado(`${conta(bons, 'estudante importado', 'estudantes importados')}. Cada um recebe por e-mail o link para criar a senha.`); location.href = 'index.html'; });
  }
})();
