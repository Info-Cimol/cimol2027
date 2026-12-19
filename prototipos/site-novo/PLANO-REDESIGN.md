# Plano do redesign da página Início (v3)

Escrito em 17/12/2026. **Feito no mesmo dia:** a v3 está em `index.html`, e a v2 ficou guardada em `index-v2.html` (com `assets/css/publico-v2.css`). O lema oficial "Tecnicamente, sua melhor opção." é o título do topo.

## O pedido

A v2 ficou sem graça: branca e azul, contida. O pedido é recuperar a energia do site antigo, com pessoas grandes na tela e cara de escola. O usuário liberou:

- inventar informação;
- usar imagens da internet;
- gerar imagens com IA;
- pesquisar sites de escola;
- reler as issues;
- usar o plugin frontend-design.

## O que fazia o site antigo funcionar

- A fachada inteira no topo.
- Blocos azuis e dourados de cantos retos.
- A grade dos 8 cursos em quadrados dourados com ícones brancos.
- Uma pessoa recortada enorme saindo da grade e invadindo a seção de baixo.
- O museu numa foto grande e o brasão grande.

As pessoas recortadas são modelos de banco de imagens, com licença da agência: `arquivos-originais/images/estudante*.png`, `55879.png` e `OBC8JS0.png`. Não reutilizar.

## Pesquisa de sites de escola

- **Liberato:** barra de portais no topo (aluno, professor, processo seletivo), foto aérea com a chamada do processo seletivo e notícias.
- **High Tech High:** foto imersiva; três blocos de cor por público (conhecer, trabalhar, matricular); fotos de alunos fazendo projetos.
- **42 São Paulo:** alunos reais em retrato enorme, título grosso em caixa alta e uma única cor de destaque.
- **SENAI RS:** topo escuro de cinema, botão de acessibilidade e VLibras.

## Conceito

- **Assinatura: a sinaleira como contador vivo no topo.** A primeira sinaleira com contador digital do Brasil foi feita no CIMOL. No topo ela vira um semáforo com dígitos de 7 segmentos desenhados em SVG.
  - Conta os dias até a próxima data: inscrições até 6/1, depois matrícula de 18 a 22/1, depois início das aulas em 15/2.
  - Verde quando está aberto, amarelo nos últimos 7 dias, vermelho quando encerrou.
  - Sempre com texto ao lado, nunca só cor.
- **Pessoas grandes:** retrato de estudante ocupando metade do topo, até a borda da tela, com a sinaleira sobreposta na divisa entre o azul e a foto.
- **Tipografia da placa da fachada:** letra condensada, dourado sobre azul. Barlow Condensed 600/700 nos títulos e Palanquin no texto.
- **Evitar os vícios apontados pelo plugin:**
  - cartões arredondados com sombra;
  - seta "→" nos botões;
  - rótulo pequeno acima de cada título;
  - uma palavra do título destacada em outra cor.

**Paleta:**
- Azul CIMOL `#1E4FA8`
- Azul-noite `#0E1B33`
- Dourado `#F5B82E`
- Branco `#FFFFFF`
- Névoa `#E9EEF6`

## Seções

1. **Barra de portais (azul-noite):** Área do aluno, Calendário, Instagram, Facebook e telefone.
2. **Menu:** brasão e CIMOL; A escola, Cursos, Notícias, Agenda e Contato; botão dourado "Inscrições 2027".
3. **Topo:** título em caixa alta, como a placa da fachada; "8 cursos gratuitos"; dois botões; a foto grande; a sinaleira-contador.
4. **Atalhos por público:** "Quero estudar aqui", "Sou aluno" e "Família".
5. **Cursos:** 8 fotos grandes de gente trabalhando sobre a faixa dourada, com o nome em letra condensada e um ícone do Bootstrap Icons.
6. **Como entrar:** as duas modalidades e os passos numerados (inscrição na Seduc, matrícula, aulas). Aqui o número é correto porque é uma sequência de verdade.
7. **Feito no CIMOL:** linha do tempo real, tirada de `site-estatico/a-escola.html`:
   - a sinaleira, nos anos 1970;
   - sirenes para semáforos (Febrace, Intel ISEF);
   - ponto cego (1º na Mostratec, 3º na Febrace, Milset no Chile, Intel ISEF em Indianápolis);
   - Móveis em 2013 (MEP, Fecitep);
   - Feintec 2019, com 354 projetos;
   - prótese para animais, 1º lugar na Faccat em 2019.
8. **Notícias:** três cartões com as notícias de 2019. A busca de notícias recentes não chegou a rodar.
9. **Agenda:** datas reais da Seduc e da escola.
10. **Museu Mestre Bauer:** foto grande da sinaleira, que fecha a história começada no topo.
11. **Rodapé azul-noite:** contatos, link do mapa, redes sociais e uma linha de crédito das fotos.

## Fotos escolhidas

Todas são do Unsplash, com licença livre. São fotos de exemplo: listar no relatório e trocar depois por alunos reais, com autorização de imagem.

Endereço para baixar: `https://images.unsplash.com/photo-<id>?w=2000&q=80&fm=jpg`

| Onde | id | autor |
|---|---|---|
| Topo (retrato) | 1787803999048-04daa389e768 | firephotos |
| Topo (alternativa) | 1773243906587-44b0e1579349 | rcp24 |
| Química | 1766297248027-611186dbccc1 | thefourthwxll |
| Mecânica (solda) | 1455165814004-1126a7199f9b | roblambertjr |
| Móveis | 1631396326838-de37e5f8bcbc | baileyal3xander |
| Design de Móveis | 1659930087003-2d64e33181f7 | craftkitties |
| Eletrotécnica | 1615774925655-a0e97fc85c14 | plataformacolsan |
| Eletrônica | 1733749130045-c8777fd49509 | meanduck |
| Informática | 1549692520-acc6669e2f0c | arifriyanto |
| Meio Ambiente | 1755718670040-05b224362fa2 | dropfastcollective |
| Feiras | 1755053757668-e67f748053eb | ziontech |
| Feiras (robô) | 1653566031536-4d1b6a9da15e | ukblacktech |

Fotos reais da escola que já estão em `assets/img`: fachada, Feintec, Mostra da Faccat, museu, oficina e laboratórios.

## Técnica

- **Base:** Bootstrap 5.3 (grade e menu offcanvas no celular), CSS próprio em BEM no `publico.css` e o contador em `publico.js`.
- **Sem o kit da taste skill.** Isso também resolve a dúvida de licença para levar a página ao cimol2027 público.
- **Baixar:**
  - Barlow Condensed, do Google Fonts (licença OFL);
  - `bootstrap.bundle.min.js` 5.3, na mesma versão do CSS em `assets/vendor`;
  - ícones avulsos do Bootstrap Icons.
- **Testar:**
  - larguras 360, 375, 390, 768, 820, 1024, 1366×657 e 1440;
  - teclado, contraste, zoom de 200% e movimento reduzido.
