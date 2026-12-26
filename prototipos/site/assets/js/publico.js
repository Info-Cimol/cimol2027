/* CIMOL, área pública: sinaleira da inscrição, passos com luz, linha do tempo e filtro de cursos. */
(() => {
  'use strict';

  const { $, $$, reduzir, hoje, dia, diasAte, emDias, troca, visor, avisa } = window.CIMOL;

  /* ---------------------------------------------------------- sinaleira da inscrição
     Datas do calendário da Seduc para 2027. No portal, virão do calendário público cadastrado no /admin (issue 19).
     "ate" é o último dia da fase; "alvo" é a data contada. */
  const FASES = [
    { ate: '2027-01-06', luz: 'verde', frase: 'para o fim das inscrições', nota: '2ª chamada da rede estadual, no Portal de Matrículas, até 6 de janeiro', ultimo: 'Último dia de inscrições: hoje' },
    { ate: '2027-01-17', alvo: '2027-01-18', luz: 'amarelo', frase: 'para a matrícula', nota: 'Matrícula da 2ª chamada de 18 a 22 de janeiro, na escola designada' },
    { ate: '2027-01-22', luz: 'verde', frase: 'para o fim da matrícula', nota: 'Matrícula da 2ª chamada até 22 de janeiro, na escola designada', ultimo: 'Último dia de matrícula: hoje' },
    { ate: '2027-02-14', alvo: '2027-02-15', luz: 'amarelo', frase: 'para o começo das aulas', nota: 'O ano letivo de 2027 começa em 15 de fevereiro' },
  ];
  const ENCERRADO = { luz: 'vermelho', frase: 'Inscrições de 2027 encerradas', nota: 'As datas de 2028 saem no calendário da Seduc' };

  $$('[data-inscricao]').forEach((el) => {
    const digitos = $('[data-digitos]', el); const frase = $('[data-frase]', el); const nota = $('[data-nota]', el);
    const fase = FASES.find((f) => hoje() <= dia(f.ate));
    let numero = null; let luz = ENCERRADO.luz;
    if (!fase) { frase.textContent = ENCERRADO.frase; nota.textContent = ENCERRADO.nota; } else {
      numero = diasAte(fase.alvo || fase.ate); nota.textContent = fase.nota;
      luz = fase.luz === 'verde' && numero <= 7 ? 'amarelo' : fase.luz;
      if (numero === 0 && fase.ultimo) { frase.textContent = fase.ultimo; numero = null; } else frase.innerHTML = `<span class="visually-hidden">${numero === 1 ? 'Falta' : 'Faltam'} ${numero} </span>${numero === 1 ? 'dia' : 'dias'} ${fase.frase}`;
    }
    const fim = () => { el.dataset.estado = luz; visor(digitos, numero); };
    if (reduzir || numero === null || !el.classList.contains('sinaleira--pendurada')) { fim(); return; }
    /* abertura: a sinaleira balança (CSS), acende as três luzes e o visor conta até o número */
    ['vermelho', 'amarelo', 'verde'].forEach((cor, i) => setTimeout(() => { el.dataset.estado = cor; }, 200 + i * 260));
    const inicio = performance.now();
    const quadro = (t) => { const k = Math.min(1, (t - inicio) / 1100); visor(digitos, Math.round(numero * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(quadro); else fim(); };
    requestAnimationFrame(quadro);
  });

  /* cada passo da inscrição ganha a luz e a situação de hoje */
  $$('.passo[data-ate]').forEach((p) => {
    const falta = diasAte(p.dataset.de); const resta = diasAte(p.dataset.ate); const el = document.createElement('span');
    const um = p.dataset.de === p.dataset.ate;
    const [estado, texto] = falta > 0 ? ['amarelo', `${um ? 'Em' : 'Abre em'} ${emDias(falta)}`] : resta > 0 ? ['verde', `Aberta: ${resta === 1 ? 'falta' : 'faltam'} ${emDias(resta)}`] : resta === 0 ? ['verde', um ? 'Hoje' : 'Último dia'] : ['vermelho', 'Encerrada'];
    el.className = 'situacao'; el.dataset.estado = estado; el.textContent = texto; p.append(el);
  });

  /* ---------------------------------------------------------- início: escolha do curso
     as fotos dos outros cursos só baixam quando a pessoa chega perto da escolha */
  const quadros = $('fieldset.quadros');
  const baixa = () => $$('.painel-curso img').forEach((i) => { i.loading = 'eager'; });
  quadros?.addEventListener('pointerenter', baixa, { once: true });
  quadros?.addEventListener('focusin', baixa, { once: true });

  /* ---------------------------------------------------------- "Feito no CIMOL": o visor mostra o ano do projeto que está na frente */
  const trilha = document.getElementById('feito-trilha');
  if (trilha) {
    const marcos = $$('.marco', trilha); const botoes = $$('[data-trilha]'); let atual = -1; let mandou = 0;
    const marca = (i) => {
      if (i === atual) return;
      atual = i; visor($('[data-ano]'), marcos[i].dataset.anoValor, 4);
      marcos.forEach((m, n) => m.classList.toggle('marco--atual', n === i));
      botoes[0].disabled = i === 0; botoes[1].disabled = i === marcos.length - 1;
    };
    botoes.forEach((b) => b.addEventListener('click', () => {
      mandou = Date.now(); marca(Math.min(marcos.length - 1, Math.max(0, atual + Number(b.dataset.trilha))));
      trilha.scrollTo({ left: marcos[atual].offsetLeft - marcos[0].offsetLeft, behavior: reduzir ? 'auto' : 'smooth' });
    }));
    trilha.addEventListener('scroll', () => {
      if (Date.now() - mandou < 700) return; /* a rolagem veio do botão, que já marcou o projeto */
      const noFim = trilha.scrollLeft >= trilha.scrollWidth - trilha.clientWidth - 4;
      marca(noFim ? marcos.length - 1 : Math.max(0, marcos.findIndex((m) => m.offsetLeft - marcos[0].offsetLeft >= trilha.scrollLeft - 40)));
    }, { passive: true });
    marca(0);
  }

  /* ---------------------------------------------------------- cursos: filtro por modalidade; também aceita cursos/index.html#integrado */
  const mosaico = $('[data-mosaico]');
  if (mosaico) {
    const filtro = $('[data-filtro-cursos]'); const cartazes = $$('.cartaz', mosaico);
    const aplica = (m) => {
      cartazes.forEach((c) => { c.hidden = !!m && !c.dataset.modalidades.split(' ').includes(m); $$('.cartaz__modos a', c).forEach((a) => { a.hidden = !!m && !a.classList.contains(`selo--${m}`); }); });
      $('[data-conta-cursos]').textContent = `${cartazes.filter((c) => !c.hidden).length} cursos`;
    };
    filtro.addEventListener('change', (e) => troca(() => aplica(e.target.value)));
    const pedido = $$('input', filtro).find((i) => i.value && `#${i.value}` === location.hash);
    if (pedido) { pedido.checked = true; aplica(pedido.value); }
  }

  /* ---------------------------------------------------------- história: o visor mostra o ano do trecho que está na tela */
  const anoHistoria = $('[data-ano-historia]');
  if (anoHistoria) {
    const itens = $$('.tempo__item');
    const marca = () => {
      const i = Math.max(0, itens.findLastIndex((x) => x.getBoundingClientRect().top <= innerHeight * 0.45));
      visor(anoHistoria, itens[i].dataset.anoValor, 4); itens.forEach((x, n) => x.classList.toggle('tempo__item--atual', n === i));
    };
    addEventListener('scroll', marca, { passive: true }); addEventListener('resize', marca); marca();
  }

  /* ---------------------------------------------------------- compartilhar a notícia */
  $('[data-whatsapp]')?.addEventListener('click', (e) => { e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`${$('h1').textContent} ${location.href}`)}`; });
  $('[data-copia-link]')?.addEventListener('click', () => navigator.clipboard.writeText(location.href).then(() => avisa('Link copiado.'), () => avisa('Copie o endereço na barra do navegador.')));
})();
