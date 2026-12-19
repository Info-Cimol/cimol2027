/* CIMOL, área pública. JavaScript puro (ES6+), sem dependência além do Bootstrap.
   - a sinaleira do topo conta os dias até a próxima data do calendário de matrícula;
   - a agenda marca as datas que já passaram;
   - a linha do tempo ganha os botões de anterior e próximo;
   - os links do menu do celular fecham o painel antes de rolar até a seção. */
(() => {
  'use strict';

  const DIA = 86400000;
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hoje = () => {
    const d = new Date();
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  };

  const dia = (iso) => {
    const [a, m, d] = iso.split('-').map(Number);
    return Date.UTC(a, m - 1, d);
  };

  /* Datas do calendário da Seduc para 2027. No portal em CodeIgniter, virão do calendário
     público cadastrado no /admin (issue 19). "ate" é o último dia da fase; "alvo" é a data contada. */
  const FASES = [
    {
      ate: '2027-01-06', alvo: '2027-01-06', luz: 'verde',
      frase: 'para o fim das inscrições',
      nota: '2ª chamada da rede estadual, no Portal de Matrículas, até 6 de janeiro',
      ultimo: 'Último dia de inscrições',
    },
    {
      ate: '2027-01-17', alvo: '2027-01-18', luz: 'amarelo',
      frase: 'para a matrícula',
      nota: 'Matrícula da 2ª chamada de 18 a 22 de janeiro, na escola designada',
    },
    {
      ate: '2027-01-22', alvo: '2027-01-22', luz: 'verde',
      frase: 'para o fim da matrícula',
      nota: 'Matrícula da 2ª chamada até 22 de janeiro, na escola designada',
      ultimo: 'Último dia de matrícula',
    },
    {
      ate: '2027-02-14', alvo: '2027-02-15', luz: 'amarelo',
      frase: 'para o começo das aulas',
      nota: 'O ano letivo de 2027 começa em 15 de fevereiro',
    },
  ];

  const ENCERRADO = {
    luz: 'vermelho',
    frase: 'Inscrições de 2027 encerradas',
    nota: 'As datas de 2028 saem no calendário da Seduc',
  };

  /* dígito de 7 segmentos, como o contador da sinaleira do museu */
  const SEGMENTOS = {
    a: '14,8 19,3 45,3 50,8 45,13 19,13',
    b: '56,14 61,19 61,44 56,49 51,44 51,19',
    c: '56,61 61,66 61,91 56,96 51,91 51,66',
    d: '14,102 19,97 45,97 50,102 45,107 19,107',
    e: '8,61 13,66 13,91 8,96 3,91 3,66',
    f: '8,14 13,19 13,44 8,49 3,44 3,19',
    g: '14,55 19,50 45,50 50,55 45,60 19,60',
  };
  const ACESOS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];

  const digito = (n) => {
    const acesos = n === null ? '' : ACESOS[n];
    const partes = Object.entries(SEGMENTOS)
      .map(([nome, pontos]) => `<polygon class="seg${acesos.includes(nome) ? ' seg--aceso' : ''}" points="${pontos}"/>`)
      .join('');
    return `<svg viewBox="0 0 64 110" focusable="false">${partes}</svg>`;
  };

  const visor = (valor) => {
    if (valor === null) return digito(null) + digito(null);
    const v = Math.max(0, Math.min(99, valor));
    return (v < 10 ? digito(null) : digito(Math.floor(v / 10))) + digito(v % 10);
  };

  const sinaleira = () => {
    const el = document.querySelector('[data-sinaleira]');
    if (!el) return;
    const visorEl = el.querySelector('[data-sinaleira-digitos]');
    const fraseEl = el.querySelector('[data-sinaleira-frase]');
    const notaEl = el.querySelector('[data-sinaleira-nota]');

    const agora = hoje();
    const fase = FASES.find((f) => agora <= dia(f.ate));
    let luz;
    let numero = null;

    if (!fase) {
      luz = ENCERRADO.luz;
      fraseEl.textContent = ENCERRADO.frase;
      notaEl.textContent = ENCERRADO.nota;
    } else {
      numero = Math.round((dia(fase.alvo) - agora) / DIA);
      luz = fase.luz === 'verde' && numero <= 7 ? 'amarelo' : fase.luz;
      notaEl.textContent = fase.nota;
      if (numero === 0 && fase.ultimo) {
        fraseEl.textContent = `${fase.ultimo}: hoje`;
        numero = null;
      } else {
        const unidade = numero === 1 ? 'dia' : 'dias';
        const falta = numero === 1 ? 'Falta' : 'Faltam';
        fraseEl.innerHTML = `<span class="visually-hidden">${falta} ${numero} </span>${unidade} ${fase.frase}`;
      }
    }

    const final = () => {
      el.dataset.estado = luz;
      visorEl.innerHTML = numero === null ? '' : visor(numero);
    };

    if (reduzir || numero === null) {
      final();
      return;
    }

    /* o único movimento da página: a sinaleira acende as três luzes e o visor conta até o número */
    ['vermelho', 'amarelo', 'verde'].forEach((cor, i) => {
      window.setTimeout(() => { el.dataset.estado = cor; }, 150 + i * 230);
    });
    const inicio = performance.now();
    const duracao = 950;
    const quadro = (t) => {
      const k = Math.min(1, (t - inicio) / duracao);
      visorEl.innerHTML = visor(Math.round(numero * (1 - (1 - k) ** 3)));
      if (k < 1) window.requestAnimationFrame(quadro);
      else final();
    };
    window.requestAnimationFrame(quadro);
  };

  const agenda = () => {
    const agora = hoje();
    document.querySelectorAll('[data-ate]').forEach((item) => {
      if (dia(item.dataset.ate) >= agora) return;
      item.classList.add('agenda__item--passou');
      const marca = document.createElement('span');
      marca.className = 'agenda__encerrado';
      marca.textContent = 'Encerrado';
      item.querySelector('.agenda__evento')?.firstChild?.after(marca);
    });
  };

  const trilha = () => {
    const caixa = document.getElementById('feito-trilha');
    if (!caixa) return;
    const botoes = document.querySelectorAll('[data-trilha]');
    const atualiza = () => {
      const fim = caixa.scrollWidth - caixa.clientWidth - 2;
      botoes.forEach((b) => {
        b.disabled = b.dataset.trilha === '-1' ? caixa.scrollLeft <= 2 : caixa.scrollLeft >= fim;
      });
    };
    botoes.forEach((b) => {
      b.addEventListener('click', () => {
        caixa.scrollBy({ left: Number(b.dataset.trilha) * caixa.clientWidth * 0.8, behavior: reduzir ? 'auto' : 'smooth' });
      });
    });
    caixa.addEventListener('scroll', atualiza, { passive: true });
    window.addEventListener('resize', atualiza);
    atualiza();
  };

  const menu = () => {
    const painel = document.getElementById('menu-celular');
    if (!painel || !window.bootstrap) return;
    painel.addEventListener('click', (evento) => {
      const link = evento.target.closest('a[href^="#"]');
      if (!link) return;
      evento.preventDefault();
      const destino = document.querySelector(link.getAttribute('href'));
      painel.addEventListener('hidden.bs.offcanvas', () => {
        if (!destino) return;
        destino.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth' });
        history.pushState(null, '', link.getAttribute('href'));
        const titulo = destino.querySelector('h1, h2') || destino;
        titulo.setAttribute('tabindex', '-1');
        titulo.focus({ preventScroll: true });
      }, { once: true });
      window.bootstrap.Offcanvas.getOrCreateInstance(painel).hide();
    });
  };

  sinaleira();
  agenda();
  trilha();
  menu();
})();
