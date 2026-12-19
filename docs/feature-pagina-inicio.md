# Branch `feature/pagina-inicio`

Etapa de 17 a 19/12/2026: estudo do site antigo e protótipo da nova página Início. Saiu da `main`, porque a `develop` ainda não existia no GitHub.

## O que foi feito

### 1. Réplica do site antigo (`prototipos/site-estatico`)

- O site de 2019 só existia no Web Archive. Foram recuperados 67 arquivos originais, guardados em `prototipos/arquivos-originais`.
- As seis páginas foram refeitas em HTML e CSS, sem programação. Detalhes no [LEIA-ME](../prototipos/site-estatico/LEIA-ME.md).
- Os nomes de candidatos suplentes foram retirados das notícias.

### 2. Início, versão 2 (`prototipos/site-novo/index-v2.html`)

- Primeira versão com visual próprio, sem copiar o layout da agência.
- Recusada: ficou branca e azul, contida demais. Está guardada só para comparação.

### 3. Início, versão 3 (`prototipos/site-novo/index.html`), a atual

- **Pesquisa:** sites da Liberato, High Tech High, 42 São Paulo e SENAI RS. O plano está em [PLANO-REDESIGN.md](../prototipos/site-novo/PLANO-REDESIGN.md).
- **Topo:** o lema oficial em dourado sobre azul, uma foto grande de estudantes e a sinaleira, que conta os dias até a próxima data de matrícula.
- **Seções:**
  - os 8 cursos em fotos, na faixa dourada;
  - como entrar, com as modalidades e os três passos;
  - "Feito no CIMOL", linha do tempo com 11 projetos;
  - notícias;
  - agenda 2027;
  - Museu Mestre Bauer;
  - contatos.
- **Tecnologia:** Bootstrap 5.3.9, Bootstrap Icons, CSS próprio em BEM e JavaScript puro.
- **Ajuste de 18/12:** o lema e o "CIMOL" da barra passaram a usar a letra do site antigo, a Palanquin Bold.

### 4. Configuração do repositório

- `CONTEXTO.md`, com o estado do projeto, as decisões e as pendências.
- `AGENTS.md`, com as regras para agentes de IA.
- `.claude/`, com a coautoria desligada e um `CLAUDE.md` que carrega os dois arquivos acima.
- `prototipos/ferramentas`, com os scripts de conferência.

## Testes da versão 3

| Teste | Resultado |
| :--- | :--- |
| Seções sobrepostas e rolagem lateral | Nenhuma em 12 tamanhos, de 320 px a 1440 px, com celular deitado e zoom de 200% |
| Lema com a letra nova | Cabe ao lado da foto em 13 larguras, de 320 a 1920 px |
| Contraste WCAG AA | Nenhum texto abaixo do mínimo |
| Teclado e menu do celular | Foco sempre visível; o menu fecha com Esc |
| Movimento reduzido | Respeitado |
| Peso | 616 KB no desktop e 504 KB no celular, medidos antes da troca da letra do lema |

Não foi testado em celular de verdade nem com leitor de tela.

## Requisitos da Início

Atende ao RF01 e à issue 6: banner, últimas notícias, acesso aos cursos e às modalidades, próximos eventos e rodapé institucional. O RNF08 (carregar em menos de 2 segundos) só dá para confirmar no servidor final.

## O que falta

A lista está nas [pendências do CONTEXTO.md](../CONTEXTO.md#pendências).

## Fontes dos dados

- [Inscrições da rede estadual para 2027](https://estado.rs.gov.br/inscricoes-na-rede-estadual-de-ensino-para-o-ano-letivo-de-2027-encerram-se-na-sexta-6)
- [Prazo das matrículas presenciais](https://estado.rs.gov.br/prazo-para-efetivar-as-matriculas-presenciais-na-rede-estadual-de-ensino-comeca-nesta-quarta-feira-9)
- [Modalidades e ano letivo](https://www.estado.rs.gov.br/aberto-periodo-de-inscricoes-para-ingresso-na-rede-estadual-de-educacao)
- [Hackatime Taquara 2025](https://www.sicredi.com.br/coop/caminhodasaguasrs/noticias/inovacao/hackatime-taquara-2025-reune-jovens-estudantes-para-encontrar-solucoes-inovadoras/)
- [Prótese para animais, Faccat](https://www2.faccat.br/portal/sites/default/files/PR%C3%93TESES%20PARA%20ANIMAIS%20IMPRESSAS%20EM%203D.pdf)
- [Site antigo no Web Archive](http://web.archive.org/web/20260215141042/https://www.cimol.g12.br/)
