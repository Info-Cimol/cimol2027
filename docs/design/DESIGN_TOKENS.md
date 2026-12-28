# Design tokens do CIMOL

Gerado por `node prototipos/fonte/montar.mjs` a partir de [tokens.css](../../prototipos/site/assets/css/tokens.css). Para mudar um valor, mude o CSS e rode o comando. As peças prontas estão em [design-system.html](../../prototipos/site/design-system.html).

## Nomes

- Os tokens são variáveis CSS em português, com hífen: `--grupo-uso` ou `--cor-tom`.
- As classes seguem o BEM: `.noticia`, `.noticia__foto`, `.noticia--principal`.
- Cor, letra e espaço vêm sempre de um token.

## Cores

### Marca

O azul carrega a página e o dourado chama para a ação. Use o dourado em poucos lugares, para ele continuar chamando.

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--azul` | `#1e4fa8` | Capas, botão primário, links e foco |
| `--azul-escuro` | `#173f88` | Botão primário com o mouse em cima |
| `--azul-noite` | `#0e1b33` | Rodapé, menu do painel e tudo que é privado |
| `--azul-noite-claro` | `#1a2b4d` | Bloco azul-noite com o mouse em cima |
| `--azul-traco` | `#4a78cd` | Só o desenho do átomo, no fundo azul |
| `--dourado` | `#f5b82e` | Inscrição, data e item ativo do menu |
| `--dourado-claro` | `#ffcb52` | Dourado com o mouse em cima e quadros alternados |
| `--dourado-escuro` | `#eaa81d` | Quadro ao lado de outro dourado |

### Neutras

O branco é o fundo das páginas. A névoa separa uma faixa da outra sem precisar de linha.

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--branco` | `#ffffff` | Fundo das páginas e letra sobre azul |
| `--nevoa` | `#e9eef6` | Faixa clara e fundo do painel |
| `--nevoa-escura` | `#d3dceb` | Divisa grossa e iniciais de usuário |
| `--borda-campo` | `#76839b` | Borda dos campos |
| `--tinta` | `#0e1b33` | Texto |
| `--tinta-suave` | `#4a5872` | Dica, data e legenda |
| `--claro` | `#dfe8f8` | Texto de apoio sobre azul |
| `--claro-suave` | `#c9d3e5` | Texto de apoio sobre azul-noite |

### Semânticas

Cada uma tem três tons: o cheio para borda e botão, o de texto e o de fundo.

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--sucesso` | `#1a7544` | Deu certo |
| `--sucesso-texto` | `#135a34` | Texto |
| `--sucesso-fundo` | `#dff2e6` | Fundo |
| `--alerta` | `#c98a00` | Atenção |
| `--alerta-texto` | `#704600` | Texto |
| `--alerta-fundo` | `#fdefcb` | Fundo |
| `--erro` | `#b3261e` | Erro e exclusão |
| `--erro-texto` | `#96201a` | Texto |
| `--erro-fundo` | `#fce6e3` | Fundo |
| `--info` | `#1e4fa8` | Informação |
| `--info-texto` | `#173f88` | Texto |
| `--info-fundo` | `#dfe8f8` | Fundo |

### Modalidade e visibilidade

O integrado é azul e o concomitante é dourado em todas as telas. O que é privado tem listras e cadeado, para a diferença não depender só da cor.

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--integrado` | `#1e4fa8` | Curso integrado |
| `--integrado-texto` | `#ffffff` | Letra do integrado |
| `--concomitante` | `#f5b82e` | Curso concomitante |
| `--concomitante-texto` | `#0e1b33` | Letra do concomitante |
| `--publico` | `#ffffff` | O que todos veem |
| `--publico-texto` | `#1e4fa8` | Letra e contorno do público |
| `--privado` | `#0e1b33` | Só para a equipe |
| `--privado-texto` | `#ffffff` | Letra do privado |

### Sinaleira

As luzes só aparecem sobre azul-noite e sempre com uma frase ao lado.

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--luz-verde` | `#35e08a` | Aberto |
| `--luz-amarela` | `#ffc531` | Está perto |
| `--luz-vermelha` | `#ff5a4d` | Encerrado ou bloqueado |
| `--luz-apagada` | `#2b3a57` | Luz apagada |
| `--visor` | `#050b18` | Caixa das luzes e do contador |
| `--visor-apagado` | `#17233f` | Segmento apagado do contador |

### Categorias e tipos de evento

Notícias e eventos usam estas cinco, mais o azul, o azul-noite e o dourado.

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--petroleo` | `#0f625e` | Visitas técnicas, por exemplo |
| `--vinho` | `#97264a` | Palestras |
| `--ferrugem` | `#a14300` | Eventos institucionais |
| `--grafite` | `#42526e` | Editais e avisos |
| `--verde` | `#1a7544` | Aulas e matrícula |

## Contraste

O mínimo é o da WCAG AA: 4,5 no texto normal e 3 em título grande, borda e desenho. A montagem para se um par ficar abaixo.

| Texto | Fundo | Onde aparece | Contraste | Mínimo |
| :--- | :--- | :--- | :--- | :--- |
| `--tinta` | `--branco` | Texto das páginas | 17,17 | 4,5 |
| `--tinta` | `--nevoa` | Texto em faixa clara | 14,74 | 4,5 |
| `--tinta-suave` | `--branco` | Dicas, datas e legendas | 7,17 | 4,5 |
| `--tinta-suave` | `--nevoa` | Texto de apoio em faixa clara | 6,15 | 4,5 |
| `--azul` | `--branco` | Links, filtros e selo Público | 7,67 | 4,5 |
| `--azul` | `--nevoa` | Paginação | 6,58 | 4,5 |
| `--branco` | `--azul` | Capas, botão primário e selo Integrado | 7,67 | 4,5 |
| `--claro` | `--azul` | Texto de apoio das capas | 6,22 | 4,5 |
| `--branco` | `--azul-escuro` | Botão primário com o mouse em cima | 9,99 | 4,5 |
| `--branco` | `--azul-noite` | Menu do painel, rodapé e selo privado | 17,17 | 4,5 |
| `--claro-suave` | `--azul-noite` | Texto de apoio do rodapé | 11,39 | 4,5 |
| `--dourado` | `--azul-noite` | Títulos do rodapé e ícones do menu | 9,63 | 4,5 |
| `--azul-noite` | `--dourado` | Botão de destaque, data e selo Concomitante | 9,63 | 4,5 |
| `--azul-noite` | `--dourado-claro` | Quadros alternados | 11,38 | 4,5 |
| `--azul-noite` | `--dourado-escuro` | Quadros alternados | 8,27 | 4,5 |
| `--sucesso-texto` | `--sucesso-fundo` | Aviso de sucesso | 7,08 | 4,5 |
| `--alerta-texto` | `--alerta-fundo` | Aviso de atenção | 7,17 | 4,5 |
| `--erro-texto` | `--erro-fundo` | Aviso de erro | 6,98 | 4,5 |
| `--info-texto` | `--info-fundo` | Aviso de informação | 8,10 | 4,5 |
| `--erro-texto` | `--branco` | Mensagem de erro do campo | 8,34 | 4,5 |
| `--branco` | `--erro` | Botão Excluir | 6,54 | 4,5 |
| `--branco` | `--petroleo` | Selo de categoria | 7,17 | 4,5 |
| `--branco` | `--vinho` | Selo de categoria | 7,80 | 4,5 |
| `--branco` | `--ferrugem` | Selo de categoria | 6,33 | 4,5 |
| `--branco` | `--grafite` | Selo de categoria | 7,88 | 4,5 |
| `--branco` | `--verde` | Selo de categoria | 5,72 | 4,5 |
| `--dourado` | `--azul` | Última linha do lema: só título grande | 4,30 | 3 |
| `--borda-campo` | `--branco` | Borda dos campos | 3,83 | 3 |
| `--luz-verde` | `--azul-noite` | Luz e contador | 9,96 | 3 |
| `--luz-amarela` | `--azul-noite` | Luz e contador | 10,86 | 3 |
| `--luz-vermelha` | `--azul-noite` | Luz e contador | 5,58 | 3 |

## Letras

As fontes ficam em `assets/fonts/`, em WOFF2. Barlow Condensed e Palanquin têm licença SIL Open Font License.

| Nível | Token | Letra | Celular (375 px) | Computador (1440 px) | Entrelinha |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Lema | `--texto-lema` | Palanquin 700, maiúsculas | 41,3 px | 70,4 px | 1,1 |
| H1 | `--texto-h1` | Barlow Condensed 700 | 44 px | 76 px | 1 |
| H2 | `--texto-h2` | Barlow Condensed 700 | 36 px | 56 px | 1 |
| H3 | `--texto-h3` | Barlow Condensed 600 | 24 px | 30 px | 1,12 |
| H4 | `--texto-h4` | Barlow Condensed 600 | 22 px | 22 px | 1,12 |
| H5 | `--texto-h5` | Barlow Condensed 600 | 19 px | 19 px | 1,2 |
| H6 | `--texto-h6` | Barlow Condensed 600 | 16 px | 16 px | 1,25 |
| Destaque | `--texto-destaque` | Palanquin 400 | 18 px | 21 px | 1,5 |
| Corpo | `--texto-corpo` | Palanquin 400 | 17 px | 18 px | 1,6 |
| Pequeno e tabela | `--texto-pequeno` | Palanquin 400 | 15 px | 15 px | 1,4 |
| Legenda | `--texto-legenda` | Palanquin 400 | 14 px | 14 px | 1,4 |

## Espaço

| Token | Valor | Em px |
| :--- | :--- | :--- |
| `--esp-1` | `0.25rem` | 4 |
| `--esp-2` | `0.5rem` | 8 |
| `--esp-3` | `0.75rem` | 12 |
| `--esp-4` | `1rem` | 16 |
| `--esp-5` | `1.5rem` | 24 |
| `--esp-6` | `2rem` | 32 |
| `--esp-7` | `3rem` | 48 |
| `--esp-8` | `4rem` | 64 |
| `--esp-9` | `6rem` | 96 |
| `--secao` | `clamp(4.5rem, 8vw, 7.5rem)` | 72 no celular e 115,2 no computador |

## Grade

É a do Bootstrap 5.3, com 24 px entre as colunas.

| Tela | Conteúdo | Colunas | Classe |
| :--- | :--- | :--- | :--- |
| Até 575 px | toda a tela, menos 18 px de cada lado | 4 | col-3 ocupa uma |
| 576 a 767 px | 540 px | 4 | col-sm-3 ocupa uma |
| 768 a 991 px | 720 px | 12 | col-md-* |
| 992 a 1199 px | 960 px | 12 | col-lg-* |
| 1200 a 1399 px | 1140 px | 12 | col-xl-* |
| 1400 px ou mais | 1320 px | 12 | col-xxl-* |

## Medidas e movimento

| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--altura-topo` | `76px` | Altura da barra do topo; 68 px no celular |
| `--toque` | `48px` | Altura padrão de botão de ícone e item de menu |
| `--barra` | `clamp(20px, 2.6vw, 36px)` | Espessura das barras da bancada |
| `--lateral` | `264px` | Largura do menu do painel; 76 px recolhido |
| `--rapido` | `0.16s` | Mouse, foco e toque |
| `--medio` | `0.42s` | Janela e recado |
| `--curva` | `cubic-bezier(0.2, 0.9, 0.25, 1)` | Curva de todos os movimentos |

## Estados

| Componente | default | hover | focus | active | disabled |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Botão | Cor cheia, ou contorno de 2 px no secundário | O fundo muda de tom e aparece uma barra embaixo | Anel de 3 px, a 3 px de distância | Desce 2 px e perde a barra | Opacidade de 45% e cursor de proibido |
| Campo | Borda cinza de 2 px | Borda azul | Borda azul e anel de 3 px | Igual ao foco, com o texto digitado | Fundo névoa e texto suave |
| Caixa de marcar e liga e desliga | Borda cinza | Caixa: volta azul-clara; liga e desliga: borda e pino azuis | Anel de 3 px | Marcada: azul com o sinal; ligada: azul com o pino dourado | Apagada, texto suave e cursor de proibido |
| Filtro e aba | Contorno azul; aba em névoa | Fundo azul bem claro; aba mais escura | Anel de 3 px | Azul cheio, com letra branca | Não existe: o filtro sem resultado mostra o estado vazio |
| Página da lista | Fundo névoa | Contorno azul | Anel de 3 px | A página atual fica azul cheia | Opacidade de 60% nas pontas |
| Link | Azul com linha de 2 px | Azul-escuro com linha dourada | Anel de 3 px | Igual ao mouse em cima | Não existe: o link sem destino vira texto |
| Item do menu | Só o texto | Linha dourada cresce embaixo | Anel de 3 px | Página atual: azul com a linha dourada | Não existe |

O anel de foco é azul em fundo claro e dourado em fundo escuro. Quem define é o fundo, pela variável `--foco`.
