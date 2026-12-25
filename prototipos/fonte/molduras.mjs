// Molduras: o que fica em volta do conteúdo em cada área. No CodeIgniter, cada uma vira um arquivo de app/Views/layouts/.
import { ESCOLA, CURSOS, CONTATOS } from './dados.mjs';
import { h, icone, atomo, migalhas, linkCurso } from './pecas.mjs';

// ------------------------------------------------------------------ site público: layouts/publico.php
const MENU = [
  ['A escola', '~/a-escola/index.html', 'escola', [['História', '~/a-escola/historia.html', 'clock-history'], ['Infraestrutura', '~/a-escola/infraestrutura.html', 'building'], ['Equipe', '~/a-escola/equipe.html', 'people'], ['Documentos', '~/a-escola/documentos.html', 'file-earmark-text']]],
  ['Cursos', '~/cursos/index.html', 'cursos', null],
  ['Notícias', '~/noticias/index.html', 'noticias'], ['Calendário', '~/calendario.html', 'calendario'], ['Contato', '~/contato.html', 'contato'],
];
const atual = (chaveAtiva, chaveItem) => (chaveAtiva === chaveItem ? ' aria-current="true"' : '');

const topoPublico = (ativo) => h`
<div class="portais">
  <div class="container portais__linha">
    <p class="portais__nome">${ESCOLA.nome}</p>
    <ul class="portais__links">
      <li><a href="tel:${ESCOLA.foneLink}">${icone('telephone')}${ESCOLA.fone}</a></li>
      <li><a href="${ESCOLA.instagram}" aria-label="Instagram do CIMOL">${icone('instagram')}</a></li>
      <li><a href="${ESCOLA.facebook}" aria-label="Facebook do CIMOL">${icone('facebook')}</a></li>
      <li><a class="portais__entrar" href="~/login.html">${icone('person-circle')}Entrar</a></li>
    </ul>
  </div>
</div>
<header class="topo">
  <div class="container topo__linha">
    <a class="marca" href="~/index.html" translate="no" aria-label="CIMOL, página inicial"><img src="~/assets/img/marca/brasao.svg" alt="" width="40" height="54"><span>CIMOL</span></a>
    <nav class="nav-principal d-none d-xl-block" aria-label="Principal">
      <ul>
        ${MENU.map(([nome, url, chaveItem, sub]) => h`<li class="nav-principal__item"${sub !== undefined && ' data-submenu'}>
          <a href="${url}"${atual(ativo, chaveItem)}><span>${nome}</span></a>
          ${sub !== undefined && h`<button class="nav-principal__abre" type="button" aria-expanded="false" aria-controls="submenu-${chaveItem}" aria-label="Abrir as páginas de ${nome}">${icone('chevron-down')}</button>
          ${sub ? h`<ul class="submenu lista-limpa" id="submenu-${chaveItem}">${sub.map(([t, u, ic]) => `<li><a href="${u}">${icone(ic)}${t}</a></li>`)}</ul>`
            : h`<div class="submenu submenu--cursos" id="submenu-${chaveItem}"><ul class="submenu__quadros lista-limpa">${CURSOS.map((c) => `<li><a href="${linkCurso(c)}">${icone(c.icone)}${c.nome}</a></li>`)}</ul><div class="submenu__modos"><a href="~/cursos/integrado.html">${icone('integrado')}Integrado</a><a href="~/cursos/concomitante.html">${icone('concomitante')}Concomitante</a><a href="~/cursos/index.html">Comparar todos</a></div></div>`}`}
        </li>`)}
      </ul>
    </nav>
    <a class="botao botao--destaque topo__inscricao" href="~/index.html#como-entrar">Inscrições 2027</a>
    <button class="topo__menu d-xl-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#menu-celular" aria-controls="menu-celular" aria-label="Abrir o menu">${icone('list')}</button>
  </div>
</header>
<div class="offcanvas offcanvas-end menu-celular" tabindex="-1" id="menu-celular" aria-labelledby="menu-celular-titulo">
  <div class="offcanvas-header menu-celular__cabeca">
    <p class="menu-celular__titulo" id="menu-celular-titulo">Menu</p>
    <button type="button" class="menu-celular__fechar" data-bs-dismiss="offcanvas" aria-label="Fechar o menu">${icone('x-lg')}</button>
  </div>
  <div class="offcanvas-body">
    <nav aria-label="Principal no celular">
      <ul class="menu-celular__lista">
        ${MENU.map(([nome, url, chaveItem, sub]) => (sub === undefined ? `<li><a href="${url}"${atual(ativo, chaveItem)}>${nome}</a></li>` : h`<li><details class="sanfona"><summary>${nome}</summary><div class="sanfona__corpo"><a href="${url}">${icone(sub ? 'house' : 'grid-3x3-gap')}${sub ? 'Conhecer a escola' : 'Ver todos os cursos'}</a>${(sub || CURSOS.map((c) => [c.nome, linkCurso(c), c.icone])).map(([t, u, ic]) => `<a href="${u}">${icone(ic)}${t}</a>`)}</div></details></li>`))}
      </ul>
    </nav>
    <div class="acoes"><a class="botao botao--destaque" href="~/index.html#como-entrar">Inscrições 2027</a><a class="botao botao--secundario" href="~/login.html">Entrar</a></div>
  </div>
</div>`;

export const rodapePublico = () => h`
<footer class="rodape fundo-noite">
  <div class="container">
    <div class="rodape__topo">
      <img src="~/assets/img/marca/brasao.svg" alt="Brasão do CIMOL" width="145" height="196" loading="lazy">
      <p class="rodape__nome"><span>Tecnicamente,</span><span>sua melhor</span><span>opção.</span></p>
    </div>
    <div class="row g-4 rodape__colunas">
      <div class="col-sm-6 col-lg-4"><h2>${ESCOLA.nome}</h2><p>${ESCOLA.rua}<br>${ESCOLA.bairro}</p><p><a href="${ESCOLA.mapa}">${icone('geo-alt')}Ver no mapa</a></p></div>
      <div class="col-sm-6 col-lg-3"><h2>Secretaria</h2><ul><li><a href="tel:${ESCOLA.foneLink}">${icone('telephone')}${ESCOLA.fone}</a></li><li><a href="tel:${ESCOLA.celularLink}">${icone('phone')}${ESCOLA.celular}</a></li><li><a href="mailto:${ESCOLA.email}">${icone('envelope')}${ESCOLA.email}</a></li></ul></div>
      <div class="col-sm-6 col-lg-3"><h2>Páginas</h2><ul>${[...MENU.map(([t, u]) => [t, u]), ['Como entrar', '~/index.html#como-entrar']].map(([t, u]) => `<li><a href="${u}">${t}</a></li>`)}</ul></div>
      <div class="col-sm-6 col-lg-2"><h2>Redes sociais</h2><ul><li><a href="${ESCOLA.instagram}">${icone('instagram')}Instagram</a></li><li><a href="${ESCOLA.facebook}">${icone('facebook')}Facebook</a></li></ul></div>
    </div>
    <div class="rodape__base"><p>© 2026 ${ESCOLA.nome}. Rede estadual de ensino do Rio Grande do Sul.</p><p>Algumas fotos são ilustrativas, do Unsplash.</p></div>
  </div>
</footer>`;

export const molduraPublica = (ativo, corpo) => `${topoPublico(ativo)}\n<main id="conteudo" tabindex="-1">${corpo}\n</main>${rodapePublico()}`;

// ------------------------------------------------------------------ quem está usando a área restrita (contas de exemplo)
export const PERFIS = {
  estudante: { nome: 'Marina Exemplo', email: 'marina@exemplo.com', papel: 'Estudante', inicio: '~/estudante/horarios.html', senha: '~/conta/senha.html' },
  servidor: { nome: 'Rogério Exemplo', email: 'rogerio@exemplo.com', papel: 'Docente', inicio: '~/servidor/painel.html', senha: '~/conta/senha-servidor.html' },
  admin: { nome: 'Bianca Exemplo', email: 'bianca@exemplo.com', papel: 'Administrador', inicio: '~/admin/dashboard.html', senha: '~/conta/senha-admin.html' },
};
// menu da conta: popover nativo, fecha com Esc ou com um clique fora. No CodeIgniter, "Sair" é um formulário POST com CSRF
export const conta = (perfil) => { const p = PERFIS[perfil]; return h`<button class="conta" type="button" popovertarget="menu-conta" aria-label="Conta de ${p.nome}"><span class="conta__iniciais" aria-hidden="true">${p.nome.split(' ').map((x) => x[0]).join('')}</span><span class="conta__nome"><strong>${p.nome}</strong><span>${p.papel}</span></span>${icone('chevron-down')}</button>
<div class="menu-conta" id="menu-conta" popover><p class="menu-conta__quem"><strong>${p.nome}</strong><span>${p.email}</span></p><ul class="lista-limpa">${perfil === 'admin' && `<li><a href="~/servidor/painel.html">${icone('layout-sidebar')}Ver a área do servidor</a></li>`}<li><a href="${p.senha}">${icone('key')}Trocar a senha</a></li><li><a href="~/index.html">${icone('globe2')}Ver o site</a></li><li><a href="~/sair.html">${icone('box-arrow-right')}Sair</a></li></ul></div>`; };

// ------------------------------------------------------------------ áreas do estudante e do servidor: layouts/restrito.php
const MENUS = {
  estudante: ['Área do estudante', [['Horários', '~/estudante/horarios.html', 'horarios', 'clock'], ['Calendário', '~/calendario.html', 'calendario', 'calendar3'], ['Notícias', '~/noticias/index.html', 'noticias', 'newspaper']]],
  servidor: ['Área do servidor', [['Painel', '~/servidor/painel.html', 'painel', 'speedometer2'], ['Calendário', '~/servidor/calendario.html', 'calendario', 'calendar3'], ['Comunicados', '~/servidor/comunicados/index.html', 'comunicados', 'megaphone']]],
};
export const molduraRestrita = (perfil, ativo, corpo) => { const [nome, itens] = MENUS[perfil === 'estudante' ? 'estudante' : 'servidor']; return h`
<header class="topo topo--restrito fundo-noite">
  <div class="container topo__linha">
    <a class="marca marca--clara" href="${PERFIS[perfil].inicio}" translate="no" aria-label="CIMOL, ${nome.toLowerCase()}"><img src="~/assets/img/marca/brasao.svg" alt="" width="40" height="54"><span>CIMOL</span></a>
    <nav class="nav-restrita" aria-label="${nome}"><ul class="lista-limpa">${itens.map(([t, u, k, ic]) => `<li><a href="${u}"${k === ativo ? ' aria-current="page"' : ''}>${icone(ic)}${t}</a></li>`)}</ul></nav>
    ${conta(perfil)}
  </div>
</header>
<main id="conteudo" tabindex="-1" data-exemplo>${corpo}</main>
<footer class="rodape-curto fundo-noite"><div class="container"><p>${ESCOLA.nome}</p><p>Precisa de ajuda? Secretaria: <a href="tel:${ESCOLA.foneLink}">${ESCOLA.fone}</a></p></div></footer>`; };

// ------------------------------------------------------------------ painel: layouts/admin.php
export const NAO_LIDAS = CONTATOS.filter((c) => !c.lida).length;
const MODULOS = [
  ['Dashboard', '~/admin/dashboard.html', 'dashboard', 'speedometer2'], ['Notícias', '~/admin/noticias/index.html', 'noticias', 'newspaper'], ['Calendário', '~/admin/calendario/index.html', 'calendario', 'calendar3'],
  ['Comunicados', '~/admin/comunicados/index.html', 'comunicados', 'megaphone'], ['Contatos', '~/admin/contatos/index.html', 'contatos', 'envelope'],
  ['Cursos', '~/admin/cursos/index.html', 'cursos', 'mortarboard'], ['Turmas', '~/admin/turmas/index.html', 'turmas', 'people'], ['Usuários', '~/admin/usuarios/index.html', 'usuarios', 'person-badge'], ['Páginas', '~/admin/paginas/index.html', 'paginas', 'file-earmark-text'],
];
// o menu recolhido é aplicado antes de desenhar a página, para ela não "pular"; em telas médias ele já começa recolhido
const RECOLHIDO = '<script>{let v=null;try{v=localStorage.getItem("lateral")}catch{}if(v==="1"||(v===null&&innerWidth<1200))document.documentElement.classList.add("lateral-recolhida")}</script>';
export const molduraPainel = (ativo, trilha, corpo) => h`${RECOLHIDO}
<div class="painel">
  <div class="lateral offcanvas-lg offcanvas-start" tabindex="-1" id="lateral" aria-label="Menu do painel"><div class="lateral__dentro fundo-noite">${atomo('lateral__atomo')}
    <div class="lateral__topo"><a class="marca marca--clara" href="~/admin/dashboard.html" translate="no" aria-label="CIMOL, painel"><img src="~/assets/img/marca/brasao.svg" alt="" width="40" height="54"><span class="lateral__rotulo">CIMOL</span></a>
      <button class="menu-celular__fechar d-lg-none" type="button" data-bs-dismiss="offcanvas" data-bs-target="#lateral" aria-label="Fechar o menu">${icone('x-lg')}</button></div>
    <nav class="lateral__nav" aria-label="Painel"><ul class="lista-limpa">${MODULOS.map(([t, u, k, ic]) => h`<li${k === 'cursos' && ' class="lateral__divisa"'}><a href="${u}"${k === ativo && ' aria-current="true"'} title="${t}">${icone(ic)}<span class="lateral__rotulo">${t}</span>${k === 'contatos' && `<span class="lateral__conta" data-nao-lidas><span data-quantas>${NAO_LIDAS}</span><span class="visually-hidden"> não lidas</span></span>`}</a></li>`)}</ul></nav>
    <button class="lateral__recolhe d-none d-lg-flex" type="button" data-recolhe aria-expanded="true" aria-controls="lateral">${icone('layout-sidebar')}<span class="lateral__rotulo">Recolher o menu</span></button>
  </div></div>
  <div class="painel__lado">
    <header class="barra">
      <button class="topo__menu d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#lateral" aria-controls="lateral" aria-label="Abrir o menu">${icone('list')}</button>
      ${migalhas(trilha, ['Dashboard', '~/admin/dashboard.html'])}
      <a class="barra__site" href="~/index.html" target="_blank" rel="noopener">${icone('box-arrow-up-right')}<span>Visualizar site público</span></a>
      ${conta('admin')}
    </header>
    <main class="miolo" id="conteudo" tabindex="-1" data-exemplo><div data-flash></div>${corpo}</main>
  </div>
</div>`;
