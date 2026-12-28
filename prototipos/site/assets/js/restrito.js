/* CIMOL: entrada (login e senhas) e horários do estudante.
   A conferência de conta, as tentativas e o bloqueio são só uma simulação; no portal, quem responde é o AuthService (issue 12). */
(() => {
  'use strict';

  const { $, $$, visor } = window.CIMOL;

  /* ---------------------------------------------------------- a sinaleira da entrada: luz, número e frase */
  const sinal = $('[data-luz-acesso]'); const digitos = sinal && $('[data-digitos]', sinal);
  /* a hora e o contador apagado têm quatro dígitos e só aparecem na tela grande */
  const quatro = (texto) => { digitos.classList.add('sinaleira__visor--hora'); visor(digitos, texto, 4); };
  const mostra = (luz, numero, frase, nota) => {
    if (!sinal) return;
    sinal.dataset.estado = luz; $('[data-frase]', sinal).textContent = frase; $('[data-nota]', sinal).textContent = nota;
    if (numero === 'hora') quatro(new Date().toTimeString().slice(0, 5).replace(':', '')); else if (numero === null) quatro('');
    else { digitos.classList.remove('sinaleira__visor--hora'); visor(digitos, numero, 2); }
  };
  if (sinal && !digitos.dataset.visor) quatro('');

  /* ---------------------------------------------------------- login */
  const login = $('[data-login]');
  const livre = () => mostra('verde', 'hora', 'Pode entrar', 'Estudantes, docentes e funcionários usam a mesma entrada.');
  if (login) {
    const contas = JSON.parse(login.dataset.contas); const erro = $('[data-erro-login]'); const caixa = $('.acesso__caixa'); const botao = $('[type="submit"]', login);
    const LIMITE = 5; const PAUSA = 60; let falhas = 0; let conta;
    const avisaErro = (texto) => { $$('[data-motivo]').forEach((m) => { m.hidden = true; }); erro.hidden = !texto; $('[data-texto-erro]', erro).textContent = texto || ''; };
    const trava = (sim) => $$('input, button', login).forEach((el) => { el.disabled = sim; });
    const bloqueia = () => {
      const fim = Date.now() + PAUSA * 1000; trava(true); avisaErro('Muitas tentativas. Espere 1 minuto para tentar de novo.');
      clearInterval(conta);
      const passa = () => {
        const resta = Math.ceil((fim - Date.now()) / 1000);
        if (resta > 0) { mostra('vermelho', resta, resta === 1 ? 'segundo para tentar de novo' : 'segundos para tentar de novo', 'A pausa protege a sua conta de quem tenta adivinhar a senha.'); return; }
        clearInterval(conta); falhas = 0; trava(false); avisaErro(''); livre(); $('[name="conta"]', login).focus();
      };
      passa(); conta = setInterval(passa, 250);
    };
    const falha = () => {
      falhas += 1;
      if (falhas >= LIMITE) { bloqueia(); return; }
      /* a mesma frase para conta que não existe, senha errada e conta inativa: não revela quem tem cadastro (RN-AUTH-02) */
      avisaErro('Credenciais inválidas ou conta inativa.');
      const n = LIMITE - falhas; mostra('vermelho', n, n === 1 ? 'tentativa antes da pausa' : 'tentativas antes da pausa', 'Depois de 5 erros seguidos, a entrada espera 1 minuto.');
      caixa.classList.remove('acesso__caixa--treme'); void caixa.offsetWidth; caixa.classList.add('acesso__caixa--treme');
      $('[name="senha"]', login).value = ''; $('[name="senha"]', login).focus();
    };
    login.addEventListener('cimol:enviar', () => {
      const destino = contas[$('[name="conta"]', login).value.trim().toLowerCase()] || contas[$('[name="conta"]', login).value.trim()];
      if (!destino) { falha(); return; }
      avisaErro(''); botao.textContent = 'Entrando…'; mostra('verde', null, 'Tudo certo', 'Abrindo a sua área.');
      setTimeout(() => { location.href = destino; }, 500);
    });
    document.addEventListener('click', (e) => {
      const atalho = e.target.closest('[data-entra]'); const simula = e.target.closest('[data-simula]');
      if (login.querySelector('input:disabled')) return;
      if (atalho) { $('[name="conta"]', login).value = atalho.dataset.entra; $('[name="senha"]', login).value = 'exemplo123'; login.requestSubmit(); }
      if (simula) { $('[name="conta"]', login).value = 'alguem@exemplo.com'; if (simula.dataset.simula === 'bloqueio') falhas = LIMITE - 1; falha(); }
    });
    /* voltar pelo navegador depois de entrar não pode deixar o botão travado em "Entrando…" */
    addEventListener('pageshow', () => { botao.textContent = 'Entrar'; });
    livre(); setInterval(() => { if (sinal.dataset.estado === 'verde') livre(); }, 20000);
    const motivo = new URLSearchParams(location.search).get('motivo'); const recado = motivo && $(`[data-motivo="${motivo}"]`);
    if (recado) recado.hidden = false;
  }
  $('[data-recupera]')?.addEventListener('cimol:enviar', () => mostra('verde', 60, 'minutos para usar o link', 'Conta a partir de quando o e-mail é enviado.'));

  /* ---------------------------------------------------------- regras da senha, acesas enquanto a pessoa digita */
  $$('[data-regras]').forEach((lista) => {
    const campo = $('[name="nova"]', lista.closest('form'));
    const regras = { tamanho: (v) => v.length >= 8, letra: (v) => /\p{L}/u.test(v), numero: (v) => /\d/.test(v) };
    campo.addEventListener('input', () => $$('[data-regra]', lista).forEach((li) => li.classList.toggle('regra--ok', regras[li.dataset.regra](campo.value))));
  });

  /* ---------------------------------------------------------- estudante: a aula de agora
     No portal, o relógio é o do aparelho. No protótipo, começa na hora escolhida e anda sozinho. */
  const painel = $('[data-relogio]');
  if (painel) {
    const aulas = JSON.parse($('[data-aulas]').textContent); const momentos = $('[data-momento]'); const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    const minutos = (t) => { const [h, m] = t.split('h').map(Number); return h * 60 + (m || 0); };
    let base; let marco; let dito = '';
    const situacao = (d) => {
      const dia = (d.getDay() + 6) % 7; const m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; const hoje = aulas[dia] || [];
      const i = hoje.findIndex((a) => minutos(a.ate) > m); const a = hoje[i];
      if (a && minutos(a.de) <= m) {
        const depois = hoje[i + 1];
        return { luz: 'verde', falta: Math.ceil(minutos(a.ate) - m), frase: `até o fim de ${a.nome}`, nota: `${a.sala}, ${a.prof}. ${depois ? `Depois, ${depois.nome}: ${depois.sala}.` : 'É a última aula de hoje.'}`, aula: `${dia}-${i}`, dia };
      }
      if (a && minutos(a.de) - m < 100) return { luz: 'amarelo', falta: Math.ceil(minutos(a.de) - m), frase: `para ${a.nome}`, nota: `${a.sala}, ${a.prof}. Começa às ${a.de}.`, dia };
      if (a) return { luz: 'amarelo', falta: null, frase: `Primeira aula às ${a.de}`, nota: `${a.nome}: ${a.sala}.`, dia };
      let n = 1; while (!(aulas[(dia + n) % 7] || []).length) n += 1;
      const proximo = (dia + n) % 7; const b = aulas[proximo][0];
      return { luz: 'vermelho', falta: null, frase: hoje.length ? 'As aulas de hoje acabaram' : 'Hoje não tem aula', nota: `${n === 1 ? 'Amanhã' : DIAS[proximo]}, às ${b.de}: ${b.nome}, ${b.sala}.`, dia };
    };
    const desenha = () => {
      const s = situacao(new Date(base + Date.now() - marco)); const luz = $('.sinaleira', painel);
      luz.dataset.estado = s.luz; visor($('[data-digitos]', luz), s.falta, 2);
      $('[data-frase]', luz).textContent = s.falta === null ? s.frase : `${s.falta === 1 ? 'minuto' : 'minutos'} ${s.frase}`; $('[data-nota]', luz).textContent = s.nota;
      $$('[data-aula]').forEach((el) => el.classList.toggle('aula--agora', el.dataset.aula === s.aula));
      $$('[data-coluna]').forEach((el) => el.classList.toggle('coluna--hoje', Number(el.dataset.coluna) === s.dia));
      /* o leitor de tela só é avisado quando muda a aula, não a cada minuto */
      if (s.frase !== dito) { dito = s.frase; $('[data-agora-voz]', painel).textContent = `${s.falta === null ? '' : `${s.falta} minutos `}${s.frase}. ${s.nota}`; }
      return s;
    };
    const escolhe = () => { base = new Date($('input:checked', momentos).value).getTime(); marco = Date.now(); const s = desenha(); document.getElementById(`aba-${Math.min(s.dia, 5)}`)?.click(); };
    momentos.addEventListener('change', escolhe); escolhe(); setInterval(desenha, 5000);
  }
  $('[data-imprime]')?.addEventListener('click', () => window.print());
})();
