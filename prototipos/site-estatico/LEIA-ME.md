# Site do CIMOL: páginas estáticas

Réplica das seis páginas do site antigo da escola, só com HTML e CSS (sem JavaScript e sem PHP).
Para ver, abra o `index.html` no navegador.

| Arquivo | Página |
| :--- | :--- |
| `index.html` | Início |
| `a-escola.html` | História, premiações, professores, diretoria e estrutura |
| `cursos.html` | Os oito cursos técnicos |
| `noticias.html` | Notícias, com janela de leitura |
| `contato.html` | Formulário de contato |
| `area-do-aluno.html` | Calendário, horários e galeria de fotos |
| `assets/css/publico.css` | Todo o estilo. As cores ficam em variáveis no começo do arquivo |

## Origem

- Conteúdo e visual: [captura de 15/02/2026 no Web Archive](http://web.archive.org/web/20260215141042/https://www.cimol.g12.br/).
- Layout original: Aclive Propaganda (2019), com o crédito mantido no rodapé.
- Fonte: Palanquin (licença aberta OFL).
- Os arquivos originais, sem redução, estão em `../arquivos-originais`.

## O que mudou em relação ao site antigo

- No celular, a foto do banner voltou a aparecer. Um erro no CSS antigo a escondia.
- A frase "Ficou com alguma dúvida?" usa a fonte certa. Antes caía numa fonte genérica.
- Notícias longas têm rolagem. Antes o texto era cortado.
- "Horários" mostra os oito cursos. No site antigo só Química estava cadastrada.
- O calendário é de 2027, com os 12 meses.
- As listas de candidatos suplentes (nomes de alunos) foram retiradas das notícias.

## O que falta

- **Grades dos cursos:** os botões "Baixe a grade completa" estão sem link, porque os arquivos antigos se perderam.
- **Horários:** os ícones ainda não levam a lugar nenhum (RF13).
- **Formulário de contato:** não envia. Isso entra com o back-end (RF10 e RF11).
- **Vídeo institucional:** o link aponta para a cópia do Web Archive, com cerca de 800 MB. O ideal é subir no YouTube.

## Revisar antes de publicar

- **Contraste:** texto branco sobre dourado tem contraste 2,3 (1,9 no dourado claro). A issue #7 pede no mínimo 4,5.
- **Professores e diretoria:** a lista é a do site antigo.
- **Fotos de estudantes:** parecem de banco de imagens. Confirmar se a escola pode continuar usando.
- **Site do museu** (museuhb.org.br): não respondeu em 17/12/2026.
- **Erros de digitação que vieram do original:** "Abril de 1014" e "helena Beatriz" (A Escola), "Incrições para 2021" (Notícias) e "Tecno em Móveis" (dentro da imagem do ícone).

## Como editar

- **Nova notícia:** em `noticias.html`, copie um `<article class="noticia">` e a `<section class="janela">` dele, e troque o número nos dois. A janela abre quando o endereço termina com o id dela, como em `noticias.html#noticia-31`.
- **Levar para o CodeIgniter:** a pasta `assets` vai para `public/assets`. O cabeçalho e o rodapé, iguais nas seis páginas, viram o layout `publico.php`. O que está dentro de `<main>` vira a view de cada página.
