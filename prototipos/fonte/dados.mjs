// Conteúdo das telas do protótipo. No portal de verdade, tudo isto vem do banco, pelo /admin.
// Com fonte: textos dos cursos, história, prêmios, direção e notícias de 2019 (site antigo do CIMOL), Hackatime (Sicredi),
// datas de matrícula e do ano letivo de 2027 (Seduc) e feriados.
// Com `exemplo: true` (ou marcado no comentário): conteúdo inventado só para preencher a tela. Trocar antes de publicar.

export const ESCOLA = {
  nome: 'Escola Técnica Estadual Monteiro Lobato', rua: 'Rua Guilherme Lahm, 1778', bairro: 'Centro, Taquara (RS)',
  fone: '(51) 3542-1309', foneLink: '+555135421309', celular: '(51) 98585-1773', celularLink: '+5551985851773', email: 'cimol@cimol.g12.br',
  instagram: 'https://www.instagram.com/cimol_monteirolobato/', facebook: 'https://www.facebook.com/CimolOficial/',
  mapa: 'https://www.openstreetmap.org/search?query=Rua%20Guilherme%20Lahm%201778%20Taquara', portal: 'https://escola.rs.gov.br/matriculas',
};

// Exemplo: nenhuma fonte diz qual curso é de qual modalidade. A escola precisa confirmar.
// Turno e duração também são de exemplo.
export const MODALIDADES = {
  integrado: {
    nome: 'Integrado', completo: 'Integrado ao Ensino Médio', pessoa: 'integrado', alt: 'Estudante de jaqueta jeans e mochila, sorrindo',
    resumo: 'Ensino Médio e curso técnico juntos, na mesma escola.', quem: 'Para quem terminou o 9º ano do Ensino Fundamental.',
    fatos: [['Turno', 'Diurno'], ['Duração', '3 anos'], ['Matrícula', 'Uma só, no CIMOL'], ['No final', 'Ensino Médio e diploma de técnico']],
    porque: ['As matérias do Ensino Médio e as do curso ficam no mesmo horário.', 'A turma é a mesma do começo ao fim.', 'Não precisa de outra escola no contraturno.'],
  },
  concomitante: {
    nome: 'Concomitante', completo: 'Concomitante ao Ensino Médio', pessoa: 'concomitante', alt: 'Estudante de óculos e lenço no cabelo, de braços cruzados',
    resumo: 'Curso técnico no CIMOL em um turno, Ensino Médio em outro.', quem: 'Para quem já está no Ensino Médio.',
    fatos: [['Turno', 'Noite'], ['Duração', '4 semestres'], ['Matrícula', 'Duas: uma no CIMOL e outra no Ensino Médio'], ['No final', 'Diploma de técnico']],
    porque: ['O curso tem só as matérias técnicas.', 'O Ensino Médio continua na escola em que você já estuda.', 'As aulas são à noite, de segunda a sexta.'],
  },
};

// [disciplina, carga horária, ementa] por ano. As grades são de exemplo: as oficiais vêm do plano de curso.
export const CURSOS = [
  { slug: 'eletronica', sigla: 'ELN', nome: 'Eletrônica', icone: 'cpu', concomitante: false,
    altPessoa: 'Estudante monta placas de circuito', resumo: 'Instala e conserta equipamentos eletroeletrônicos.',
    texto: 'O curso habilita o profissional para atuar na manutenção e instalação de equipamentos eletroeletrônicos e para executar atividades atendendo às normas de segurança, aos sistemas de gestão e à responsabilidade social e ambiental.',
    faz: ['Conserta e instala equipamentos', 'Monta e testa placas de circuito', 'Segue normas de segurança e de meio ambiente'], sala: 'escola/laboratorio-eletronica', altSala: 'Bancadas do laboratório de Eletrônica do CIMOL',
    anos: [
      [['Eletricidade Básica', 120, 'Tensão, corrente, resistência e leis dos circuitos.'], ['Medidas Elétricas', 80, 'Uso de multímetro, fonte e osciloscópio.'], ['Desenho Técnico', 80, 'Leitura e desenho de esquemas eletrônicos.'], ['Segurança do Trabalho', 40, 'Riscos elétricos, EPIs e primeiros socorros.']],
      [['Eletrônica Analógica', 160, 'Diodos, transistores, amplificadores e fontes.'], ['Eletrônica Digital', 120, 'Portas lógicas, contadores e memórias.'], ['Montagem de Circuitos', 120, 'Projeto de placa, solda e testes na bancada.']],
      [['Microcontroladores', 160, 'Programação de placas para ler sensores e acionar motores.'], ['Manutenção de Equipamentos', 160, 'Diagnóstico e conserto de aparelhos.'], ['Automação e Controle', 80, 'Sensores, atuadores e controladores.'], ['Projeto Integrador', 80, 'Um projeto por equipe, do esquema ao protótipo.']],
    ] },
  { slug: 'eletrotecnica', sigla: 'ELT', nome: 'Eletrotécnica', icone: 'lightning-charge', concomitante: true,
    altPessoa: 'Estudante de capacete e jaqueta de segurança, sorrindo', resumo: 'Opera e mantém instalações elétricas na indústria.',
    texto: 'O curso forma profissionais-cidadãos competentes técnica e socialmente, que saibam gerenciar atividades de execução, operação e manutenção de instalações e equipamentos na indústria, em empresas de prestação de serviços e como empreendedores.',
    faz: ['Executa e mantém instalações elétricas', 'Opera equipamentos na indústria', 'Presta serviço em empresas ou por conta própria'], sala: 'escola/laboratorio-bancadas', altSala: 'Laboratório do CIMOL com bancadas de teste',
    anos: [
      [['Eletricidade', 160, 'Circuitos em corrente contínua e alternada.'], ['Desenho Técnico e CAD', 80, 'Plantas e diagramas elétricos no computador.'], ['Segurança em Eletricidade', 40, 'Trabalho seguro em instalações elétricas.'], ['Medidas Elétricas', 80, 'Instrumentos e registro de medições.']],
      [['Instalações Elétricas Prediais', 160, 'Dimensionamento, montagem e norma técnica.'], ['Máquinas Elétricas', 120, 'Motores, geradores e transformadores.'], ['Comandos Elétricos', 120, 'Partidas de motores e quadros de comando.']],
      [['Instalações Industriais', 160, 'Redes, proteção e distribuição de energia.'], ['Automação Industrial', 120, 'Controladores programáveis e sensores.'], ['Projetos Elétricos', 120, 'Projeto completo, com memorial e orçamento.'], ['Projeto Integrador', 80, 'Um projeto por equipe, com visita técnica.']],
    ] },
  { slug: 'mecanica', sigla: 'MEC', nome: 'Mecânica', icone: 'gear-wide-connected', concomitante: true,
    altPessoa: 'Estudante de macacão azul segura uma marreta', resumo: 'Programa e opera máquinas operatrizes.',
    texto: 'O curso habilita o profissional a programar, executar e supervisionar o trabalho em máquinas operatrizes e equipamentos mecânicos, controlar a qualidade dos instrumentos e planejar e avaliar sistemas automatizados.',
    faz: ['Programa e opera máquinas operatrizes', 'Controla a qualidade das peças e dos instrumentos', 'Planeja sistemas automatizados'], sala: 'escola/oficina', altSala: 'Oficina do CIMOL com furadeiras de bancada',
    anos: [
      [['Desenho Mecânico', 120, 'Vistas, cortes, cotas e tolerâncias.'], ['Metrologia', 80, 'Paquímetro, micrômetro e controle de medidas.'], ['Tecnologia dos Materiais', 80, 'Metais, ligas, polímeros e ensaios.'], ['Ajustagem', 120, 'Traçagem, corte, lima e furação na bancada.']],
      [['Usinagem Convencional', 160, 'Torno e fresadora, da preparação à peça pronta.'], ['CAD e CAM', 120, 'Modelagem em 3D e caminho da ferramenta.'], ['Soldagem', 80, 'Processos, preparação e inspeção da solda.']],
      [['Usinagem CNC', 160, 'Programação e operação de máquinas CNC.'], ['Manutenção Mecânica', 120, 'Manutenção preventiva e corretiva.'], ['Hidráulica e Pneumática', 80, 'Circuitos, válvulas e cilindros.'], ['Projeto Integrador', 80, 'Projeto e fabricação de uma máquina ou dispositivo.']],
    ] },
  { slug: 'moveis', sigla: 'MOV', nome: 'Móveis', icone: 'hammer', concomitante: false,
    altPessoa: 'Estudante de jardineira cinza e óculos, sorrindo', resumo: 'Projeta e fabrica móveis e esquadrias.',
    texto: 'O curso habilita profissionais a desenvolver projetos de móveis e esquadrias de maneira criativa e inovadora, otimizando aspectos estéticos, formais e funcionais e ajustando-os aos apelos do mercado e às necessidades do usuário.',
    faz: ['Desenvolve projetos de móveis e esquadrias', 'Une forma, uso e estética', 'Ajusta a peça ao mercado e a quem vai usar'], sala: 'escola/oficina', altSala: 'Oficina do CIMOL com furadeiras de bancada',
    anos: [
      [['Desenho Técnico', 120, 'Projeções, cortes e detalhes de encaixe.'], ['Tecnologia da Madeira', 80, 'Espécies, painéis, secagem e propriedades.'], ['Marcenaria', 160, 'Ferramentas manuais, encaixes e montagem.'], ['Segurança do Trabalho', 40, 'Uso seguro das máquinas da oficina.']],
      [['Processos de Fabricação', 160, 'Do plano de corte à montagem.'], ['Desenho no Computador', 120, 'Projeto do móvel em 2D e 3D.'], ['Acabamento e Revestimento', 80, 'Lixa, pintura, verniz e laminados.']],
      [['Projeto de Móveis e Esquadrias', 160, 'Projeto completo, da medida ao desenho de produção.'], ['Planejamento da Produção', 120, 'Etapas, tempos e organização da fábrica.'], ['Custos e Orçamentos', 80, 'Preço, material e mão de obra.'], ['Projeto Integrador', 80, 'Um móvel projetado e fabricado pela equipe.']],
    ] },
  { slug: 'design-de-moveis', sigla: 'DES', nome: 'Design de Móveis', icone: 'rulers', concomitante: false,
    altPessoa: 'Estudante de jardineira mostarda, de braços cruzados', resumo: 'Cria peças para o mercado moveleiro.',
    texto: 'O curso forma um profissional capaz de atuar no mercado moveleiro, atendendo às tendências de maneira criativa e inovadora na concepção dos variados itens de um mobiliário.',
    faz: ['Cria móveis do rascunho ao modelo', 'Acompanha tendências do mercado moveleiro', 'Representa a ideia em desenho, maquete e 3D'], sala: 'escola/sala-de-aula', altSala: 'Sala de aula do CIMOL com carteiras azuis',
    anos: [
      [['Desenho de Observação', 120, 'Proporção, luz, sombra e perspectiva.'], ['Desenho Técnico', 80, 'Vistas, cotas e escalas.'], ['História do Mobiliário', 40, 'Estilos e movimentos do design.'], ['Materiais e Tecnologia', 80, 'Madeira, metal, tecido e plástico.']],
      [['Projeto de Mobiliário', 160, 'Pesquisa, conceito e desenvolvimento da peça.'], ['Ergonomia', 80, 'Medidas do corpo e conforto.'], ['Modelagem 3D', 120, 'Modelos e imagens no computador.'], ['Maquetes e Protótipos', 80, 'Modelos em escala e teste de uso.']],
      [['Design para a Indústria', 160, 'Projeto pensado para produzir em série.'], ['Tendências e Mercado', 80, 'Pesquisa de público e de feira.'], ['Detalhamento Técnico', 120, 'Desenho de produção e ficha técnica.'], ['Projeto Integrador', 80, 'Coleção de peças apresentada pela equipe.']],
    ] },
  { slug: 'quimica', sigla: 'QUI', nome: 'Química', icone: 'flask', concomitante: true,
    altPessoa: 'Estudante de jaleco e luvas segura um frasco de tampa vermelha', resumo: 'Trabalha em laboratórios de pesquisa e de controle de qualidade.',
    texto: 'O curso habilita o profissional a trabalhar em laboratórios de pesquisa e de controle de qualidade, na operação da área industrial e de equipamentos, na administração e na prestação de serviços em setores afins e em organizações públicas.',
    faz: ['Faz análises em laboratório', 'Controla a qualidade de produtos', 'Opera processos e equipamentos na indústria'], sala: 'escola/laboratorio-bancadas', altSala: 'Laboratório do CIMOL com bancadas',
    anos: [
      [['Química Geral', 160, 'Matéria, ligações e reações.'], ['Técnicas de Laboratório', 120, 'Vidraria, soluções e boas práticas.'], ['Química Inorgânica', 80, 'Ácidos, bases, sais e óxidos.'], ['Segurança em Laboratório', 40, 'Rótulos, descarte e emergências.']],
      [['Química Orgânica', 120, 'Funções, reações e sínteses simples.'], ['Físico-Química', 120, 'Energia, velocidade e equilíbrio.'], ['Química Analítica', 160, 'Análise qualitativa e titulações.']],
      [['Análise Instrumental', 160, 'Cromatografia e espectrofotometria.'], ['Processos Industriais', 120, 'Operações, balanços e controle.'], ['Tratamento de Efluentes', 80, 'Análise e tratamento da água.'], ['Projeto Integrador', 80, 'Pesquisa em equipe, do problema ao resultado.']],
    ] },
  { slug: 'informatica', sigla: 'INF', nome: 'Informática', icone: 'pc-display', concomitante: true,
    altPessoa: 'Estudante sorri com um notebook aberto na mão', resumo: 'Desenvolve sistemas de computador.',
    texto: 'O curso forma profissionais para atuar nas diversas áreas da informática, especificamente no desenvolvimento de sistemas computacionais, com formação humanística e integral, visando um profissional competente e com responsabilidade social.',
    faz: ['Desenvolve sites e sistemas', 'Monta e configura redes e computadores', 'Trabalha em equipe, do pedido à entrega'], sala: 'escola/laboratorio-componentes', altSala: 'Laboratório do CIMOL com componentes e computadores',
    anos: [
      [['Lógica de Programação', 160, 'Algoritmos, variáveis, condições e laços.'], ['Fundamentos de Informática', 80, 'Como o computador funciona, por dentro e por fora.'], ['Montagem e Manutenção', 80, 'Peças, montagem, sistema operacional e diagnóstico.'], ['Design de Interfaces', 80, 'Telas claras, acessíveis e fáceis de usar.']],
      [['Programação Web', 160, 'HTML, CSS, JavaScript e PHP.'], ['Banco de Dados', 120, 'Modelagem, SQL e MySQL.'], ['Redes de Computadores', 120, 'Cabeamento, endereços e serviços.'], ['Análise de Sistemas', 80, 'Requisitos, diagramas e planejamento.']],
      [['Desenvolvimento de Sistemas', 160, 'Um sistema completo, com MVC e controle de versão.'], ['Programação para Celular', 120, 'Aplicativos e consumo de serviços.'], ['Segurança da Informação', 80, 'Senhas, permissões e ataques comuns.'], ['Projeto Integrador', 80, 'Um sistema real, feito em equipe para a comunidade.']],
    ] },
  { slug: 'meio-ambiente', sigla: 'AMB', nome: 'Meio Ambiente', icone: 'tree', concomitante: false,
    altPessoa: 'Estudante de óculos segura um cesto com um ramo de eucalipto', resumo: 'Cuida de resíduos, licenciamento e perícia ambiental.',
    texto: 'O curso forma profissionais para diferentes ramos da indústria, com conhecimentos científicos e tecnológicos nas áreas ambientais: tratamento de resíduos, gestão, saúde, avaliação de impacto, licenciamento e perícia ambiental.',
    faz: ['Trata resíduos e efluentes', 'Avalia impactos e prepara licenças', 'Trabalha com gestão e perícia ambiental'], sala: 'escola/laboratorio-bancadas', altSala: 'Laboratório do CIMOL com bancadas',
    anos: [
      [['Ecologia', 120, 'Ecossistemas, biomas e biodiversidade.'], ['Química Ambiental', 80, 'Poluentes no ar, na água e no solo.'], ['Cartografia e Geoprocessamento', 80, 'Mapas, GPS e imagens de satélite.'], ['Legislação Ambiental', 40, 'Leis, órgãos e responsabilidades.']],
      [['Água e Efluentes', 160, 'Coleta, análise e tratamento.'], ['Resíduos Sólidos', 120, 'Separação, destino e plano de gerenciamento.'], ['Áreas Degradadas', 80, 'Diagnóstico e recuperação do solo e da mata.']],
      [['Avaliação de Impacto Ambiental', 160, 'Estudos, medidas e relatórios.'], ['Licenciamento Ambiental', 120, 'Etapas, documentos e prazos.'], ['Perícia e Auditoria', 80, 'Vistoria, laudo e auditoria.'], ['Projeto Integrador', 80, 'Diagnóstico ambiental de um lugar da cidade.']],
    ] },
];
// matérias do Ensino Médio no curso integrado, por ano (exemplo)
export const COMUM = [['Língua Portuguesa', 120], ['Matemática', 120], ['Física, Química e Biologia', 160], ['História, Geografia, Filosofia e Sociologia', 160], ['Língua Inglesa', 40], ['Arte e Educação Física', 80]];

// curso + modalidade = uma página, como na RN-CUR-01
export const OFERTAS = CURSOS.flatMap((c) => ['integrado', ...(c.concomitante ? ['concomitante'] : [])].map((m) => ({ ...c, modalidade: m, pagina: `cursos/tecnico-em-${c.slug}-${m}.html`, etapas: etapas(c, m) })));
function etapas(c, m) {
  const pref = c.sigla;
  const codigo = (e, i) => `${pref}-${e}${String(i + 1).padStart(2, '0')}`;
  if (m === 'integrado') return c.anos.map((l, i) => ({ nome: `${i + 1}º ano`, tecnicas: l.map((d, j) => ({ codigo: codigo(i + 1, j), nome: d[0], ch: d[1], ementa: d[2] })), comum: COMUM }));
  const todas = c.anos.flat(); const porEtapa = Math.ceil(todas.length / 4);
  return [0, 1, 2, 3].map((e) => ({ nome: `${e + 1}º semestre`, tecnicas: todas.slice(e * porEtapa, (e + 1) * porEtapa).map((d, j) => ({ codigo: codigo(e + 1, j), nome: d[0], ch: d[1], ementa: d[2] })), comum: null }));
}

// categorias da issue 2, com a cor da badge definida no /admin
export const CATEGORIAS = {
  feiras: { nome: 'Feiras', cor: 'azul' }, 'visitas-tecnicas': { nome: 'Visitas Técnicas', cor: 'petroleo' }, palestras: { nome: 'Palestras', cor: 'vinho' },
  hackathons: { nome: 'Hackathons', cor: 'noite' }, 'eventos-institucionais': { nome: 'Eventos Institucionais', cor: 'ferrugem' }, 'editais-e-avisos': { nome: 'Editais e Avisos', cor: 'grafite' },
};

// semDia: a fonte só diz o mês. A data das duas primeiras é a de publicação no portal, de exemplo.
export const NOTICIAS = [
  { slug: 'inscricoes-da-2a-chamada', categoria: 'editais-e-avisos', data: '2026-12-15', foto: 'escola/fachada', alt: 'Fachada azul e branca do CIMOL, na Rua Guilherme Lahm', titulo: 'Inscrições da 2ª chamada vão até 6 de janeiro',
    resumo: 'O pedido de vaga é feito no Portal de Matrículas da Seduc. A matrícula é de 18 a 22 de janeiro, na escola designada.', corpo: ['As inscrições da 2ª chamada da rede estadual vão de 13 de dezembro de 2026 a 6 de janeiro de 2027. O pedido de vaga é feito pela internet, no Portal de Matrículas da Secretaria da Educação.', 'Quem for designado para o CIMOL faz a matrícula de 18 a 22 de janeiro, na escola. As aulas começam em 15 de fevereiro.', ['O que fazer', ['Entrar no Portal de Matrículas até 6 de janeiro.', 'Fazer o pedido de vaga para o CIMOL.', 'Acompanhar o resultado no próprio portal.', 'Trazer os documentos à escola entre 18 e 22 de janeiro.']]], fonte: ['Portal de Matrículas da Seduc', 'https://escola.rs.gov.br/matriculas'] },
  { slug: 'aulas-comecam-em-15-de-fevereiro', categoria: 'editais-e-avisos', data: '2026-12-14', foto: 'escola/sala-de-aula', alt: 'Sala de aula com carteiras azuis e quadro verde', titulo: 'Aulas de 2027 começam em 15 de fevereiro',
    resumo: 'O calendário da rede estadual prevê o fim do ano letivo em 17 de dezembro.', corpo: ['O ano letivo de 2027 da rede estadual começa em 15 de fevereiro e termina em 17 de dezembro.', 'As outras datas da escola, como entrega de boletins, Interséries e Feintec, entram no calendário do portal assim que forem confirmadas.'], fonte: ['Secretaria da Educação do RS', 'https://educacao.rs.gov.br/'] },
  { slug: 'hackatime-taquara-2025', categoria: 'hackathons', data: '2025-08-01', semDia: true, foto: 'noticias/hackathon', alt: 'Três jovens programam em notebooks, sentados em pufes', titulo: 'Aluno do CIMOL está no grupo que venceu o Hackatime Taquara',
    resumo: '53 estudantes de quatro escolas passaram 48 horas criando soluções para problemas da comunidade, no Centro de Eventos da Faccat.', corpo: ['O Hackatime Taquara reuniu 53 estudantes de quatro escolas no Centro de Eventos da Faccat. Foram 48 horas de trabalho para criar soluções para problemas da comunidade.', 'O grupo vencedor tem um aluno do curso de Informática do CIMOL.', ['Em números', ['53 estudantes', '4 escolas', '48 horas de maratona']]], fonte: ['Sicredi Caminho das Águas', 'https://www.sicredi.com.br/coop/caminhodasaguasrs/noticias/inovacao/hackatime-taquara-2025-reune-jovens-estudantes-para-encontrar-solucoes-inovadoras/'] },
  { slug: 'vencedores-da-11a-feintec', categoria: 'feiras', data: '2019-11-07', foto: 'escola/feintec', alt: 'Cinco participantes da 11ª Feintec com a camiseta da feira, um deles com o troféu', titulo: 'Conhecidos os vencedores da 11ª Feintec',
    resumo: 'Foram 354 projetos inscritos e 30 selecionados para a apresentação, em três dias de feira no ginásio do CIMOL.', corpo: ['A 11ª Feintec teve 354 projetos inscritos. Destes, 30 foram selecionados para a apresentação, em três dias de feira no ginásio do CIMOL.', ['Projetos vencedores', ['Experiência e Prêmio Destaque: Sala de Aula 2.0, do curso de Design de Móveis.', 'Estudo: aprimoramento do potencial turístico de São Francisco de Paula.', 'Inovação Tecnológica: aplicativo para autodefesa da mulher, de Informática, com o 1º Prêmio Mostratec.', 'Inovação Industrial: reciclagem de rejeitos da indústria calçadista, de Química, com credencial internacional para 2020.', 'Prêmio Feevale: aplicativo de auxílio na educação de crianças autistas, de Informática.', '2º Prêmio Mostratec: órteses ortopédicas em impressora 3D, de Mecânica.', 'Projeto da Galera: próteses para animais em 3D, de Mecânica.']]] },
  { slug: 'protese-para-animais-vence-mostra-da-faccat', categoria: 'feiras', data: '2019-10-01', semDia: true, foto: 'escola/mostra-faccat', alt: 'Alunos e professores premiados seguram a bandeira azul do CIMOL', titulo: 'Prótese para animais vence a mostra da Faccat',
    resumo: 'Alunos de Mecânica imprimiram a peça em 3D para baixar o custo e a espera.', corpo: ['Uma prótese para animais, impressa em 3D, ficou em 1º lugar na Mostra Científica Júnior da Faccat.', 'O projeto é de alunos do curso de Mecânica. A impressão em 3D baixa o custo da peça e diminui a espera de quem precisa dela.'] },
  { exemplo: true, slug: 'quimica-visita-estacao-de-tratamento', categoria: 'visitas-tecnicas', data: '2026-11-19', foto: 'noticias/laboratorio-de-quimica', alt: 'Duas estudantes de jaleco observam um balão de vidro no laboratório', titulo: 'Química visita estação de tratamento de água', resumo: 'A turma acompanhou a água desde a chegada até a análise final no laboratório.', corpo: ['Texto de exemplo. A turma do 2º ano de Química acompanhou o caminho da água dentro da estação, da chegada até a análise no laboratório.', 'De volta à escola, cada grupo repetiu dois dos testes vistos na visita e comparou os resultados.'] },
  { exemplo: true, slug: 'terceiros-anos-conversam-sobre-primeiro-emprego', categoria: 'palestras', data: '2026-11-05', foto: 'escola/corredor', alt: 'Corredor do CIMOL', titulo: 'Terceiros anos conversam sobre o primeiro emprego', resumo: 'Currículo, entrevista e estágio foram os assuntos da manhã.', corpo: ['Texto de exemplo. A conversa tratou de currículo, entrevista e estágio, com perguntas das turmas do 3º ano.', 'A coordenação de cada curso recebe as dúvidas que ficaram para depois.'] },
  { exemplo: true, slug: 'bancos-feitos-na-oficina', categoria: 'eventos-institucionais', data: '2026-10-22', foto: 'noticias/oficina-de-moveis', alt: 'Marceneiro de avental aplaina uma tábua na bancada', titulo: 'Bancos feitos na oficina de Móveis vão para o pátio', resumo: 'O projeto saiu do desenho à entrega em dois meses.', corpo: ['Texto de exemplo. A turma de Móveis mediu o pátio, desenhou o banco, fez o plano de corte e montou as peças na oficina.', 'O acabamento foi escolhido para aguentar sol e chuva.'], galeria: [['escola/oficina', 'Oficina do CIMOL'], ['noticias/oficina-de-moveis', 'Marceneiro aplaina uma tábua'], ['noticias/design-de-moveis', 'Mãos marcam uma medida a lápis na madeira']] },
  { exemplo: true, slug: 'feintec-2027-prepara-inscricoes', categoria: 'feiras', data: '2026-10-08', foto: 'noticias/feira-de-projetos', alt: 'Três estudantes sorriem atrás de uma mesa com projetos numa feira', titulo: 'Próxima Feintec prepara a inscrição de projetos', resumo: 'As equipes já podem procurar um professor para orientar o trabalho.', corpo: ['Texto de exemplo. As equipes podem ter até três alunos e precisam de um professor orientador.', 'O regulamento e o formulário de inscrição entram na página de Documentos.'] },
  { exemplo: true, slug: 'meio-ambiente-faz-estudo-de-campo', categoria: 'visitas-tecnicas', data: '2026-09-24', foto: 'noticias/estudo-na-mata', alt: 'Turma faz estudo de campo numa mata, com cadernos e mochilas', titulo: 'Meio Ambiente faz estudo de campo na mata', resumo: 'A turma mediu árvores, coletou amostras de solo e fez o mapa da área.', corpo: ['Texto de exemplo. A turma mediu árvores, coletou amostras de solo e marcou os pontos no mapa.', 'Os dados viram um relatório, apresentado no fim do trimestre.'] },
  { exemplo: true, slug: 'eletronica-monta-robo-seguidor-de-linha', categoria: 'eventos-institucionais', data: '2026-09-10', foto: 'noticias/placa-eletronica', alt: 'Mãos soldam componentes numa placa de circuito', titulo: 'Eletrônica monta robô seguidor de linha', resumo: 'O trabalho juntou solda, sensores e programação no mesmo projeto.', corpo: ['Texto de exemplo. Cada grupo montou a placa, soldou os sensores e programou o robô para seguir uma linha preta no chão.', 'O próximo passo é diminuir o tempo de volta.'], galeria: [['escola/laboratorio-eletronica', 'Laboratório de Eletrônica'], ['noticias/placa-eletronica', 'Mãos soldam uma placa de circuito'], ['escola/laboratorio-componentes', 'Laboratório com componentes']] },
  { exemplo: true, slug: 'informatica-participa-de-maratona', categoria: 'hackathons', data: '2026-08-27', foto: 'noticias/programacao', alt: 'Estudante escreve código num computador de dois monitores', titulo: 'Informática participa de maratona de programação', resumo: 'Foram dez problemas para resolver em cinco horas.', corpo: ['Texto de exemplo. As equipes tiveram cinco horas para resolver dez problemas de lógica e programação.', 'Quem quiser treinar para a próxima pode procurar a coordenação do curso.'] },
];

// tipos da issue 2 e os dois propostos no sitemap (Inscrições e Matrícula, Feriados e Recessos)
export const TIPOS = {
  inscricoes: { nome: 'Inscrições e Matrícula', icone: 'pencil', cor: 'azul' }, aulas: { nome: 'Início das Aulas', icone: 'easel', cor: 'verde' }, boletins: { nome: 'Entrega de Boletins', icone: 'card-list', cor: 'petroleo' },
  interseries: { nome: 'Interséries', icone: 'trophy', cor: 'ferrugem' }, feriados: { nome: 'Feriados e Recessos', icone: 'sun', cor: 'grafite' }, outro: { nome: 'Outro', icone: 'bookmark', cor: 'vinho' },
  conselho: { nome: 'Conselho de Classe', icone: 'people', cor: 'noite' }, notas: { nome: 'Entrega de Notas', icone: 'journal-text', cor: 'noite' },
};
const ev = (de, ate, tipo, titulo, detalhe, mais = {}) => ({ de, ate: ate || de, tipo, titulo, detalhe, ...mais });
export const EVENTOS = [
  ev('2026-12-13', '2027-01-06', 'inscricoes', 'Inscrições da 2ª chamada', 'No Portal de Matrículas da Seduc.'),
  ev('2027-01-01', '', 'feriados', 'Ano-Novo', 'Feriado nacional.'),
  ev('2027-01-18', '2027-01-22', 'inscricoes', 'Matrícula da 2ª chamada', 'Na escola designada.'),
  ev('2027-02-09', '', 'feriados', 'Carnaval', 'Ponto facultativo.'),
  ev('2027-02-15', '', 'aulas', 'Começo das aulas', 'Início do ano letivo em toda a rede estadual.'),
  ev('2027-03-26', '', 'feriados', 'Sexta-feira Santa', 'Feriado nacional.'),
  ev('2027-04-21', '', 'feriados', 'Tiradentes', 'Feriado nacional.'),
  ev('2027-05-01', '', 'feriados', 'Dia do Trabalho', 'Feriado nacional.'),
  ev('2027-05-14', '', 'boletins', 'Boletins do 1º trimestre', 'Entrega aos responsáveis, na sala de cada turma.', { exemplo: true, hora: '18h às 21h' }),
  ev('2027-05-27', '', 'feriados', 'Corpus Christi', 'Ponto facultativo.'),
  ev('2027-06-21', '2027-06-25', 'interseries', 'Interséries', 'Jogos entre as turmas, no ginásio.', { exemplo: true }),
  ev('2027-07-11', '', 'outro', 'Aniversário do CIMOL', '67 anos de escola.'),
  ev('2027-08-20', '', 'boletins', 'Boletins do 2º trimestre', 'Entrega aos responsáveis, na sala de cada turma.', { exemplo: true, hora: '18h às 21h' }),
  ev('2027-09-07', '', 'feriados', 'Independência do Brasil', 'Feriado nacional.'),
  ev('2027-09-20', '', 'feriados', 'Revolução Farroupilha', 'Feriado estadual.'),
  ev('2027-10-12', '', 'feriados', 'Nossa Senhora Aparecida', 'Feriado nacional.'),
  ev('2027-10-19', '2027-10-21', 'outro', 'Feintec', 'Feira de Inovação Tecnológica, aberta à comunidade.', { exemplo: true }),
  ev('2027-11-02', '', 'feriados', 'Finados', 'Feriado nacional.'),
  ev('2027-11-15', '', 'feriados', 'Proclamação da República', 'Feriado nacional.'),
  ev('2027-11-20', '', 'feriados', 'Consciência Negra', 'Feriado nacional.'),
  ev('2027-12-17', '', 'outro', 'Fim do ano letivo', 'Último dia de aula na rede estadual.'),
  ev('2027-12-25', '', 'feriados', 'Natal', 'Feriado nacional.'),
  // só para docentes e funcionários, todos de exemplo
  ev('2027-02-11', '2027-02-12', 'outro', 'Formação de professores', 'No auditório, com presença registrada.', { exemplo: true, privado: true, hora: '8h às 17h' }),
  ev('2027-03-19', '', 'notas', 'Prazo do plano de ensino', 'Enviar pelo sistema da rede.', { exemplo: true, privado: true, hora: 'até as 18h' }),
  ev('2027-04-30', '', 'notas', 'Prazo das notas do 1º trimestre', 'Lançar no sistema da rede.', { exemplo: true, privado: true, hora: 'até as 18h' }),
  ev('2027-05-07', '', 'conselho', 'Conselho de Classe do 1º trimestre', 'Na sala dos professores.', { exemplo: true, privado: true, hora: '13h30 às 18h' }),
  ev('2027-08-06', '', 'notas', 'Prazo das notas do 2º trimestre', 'Lançar no sistema da rede.', { exemplo: true, privado: true, hora: 'até as 18h' }),
  ev('2027-08-13', '', 'conselho', 'Conselho de Classe do 2º trimestre', 'Na sala dos professores.', { exemplo: true, privado: true, hora: '13h30 às 18h' }),
].sort((a, b) => a.de.localeCompare(b.de));

// linha do tempo dos prêmios (site antigo)
export const FEITO = [
  { ano: '2000', periodo: '2000 e 2001', titulo: 'Máquina fresadora automatizada', itens: ['1º lugar em projetos integrados na Mostratec', 'Expo Science Internacional, em Grenoble (França)'] },
  { ano: '2002', periodo: '2002 e 2003', titulo: 'Sistema de ensino informatizado', itens: ['2º lugar na Febrace', 'Prêmio Intel de Tecnologia', 'Representou o Brasil na Rússia'] },
  { ano: '2003', periodo: '2003 e 2004', titulo: 'Sistema de auxílio para deficientes visuais', itens: ['1º lugar na Febrace', 'Prêmio Intel para representar o país em Indianápolis (EUA)'] },
  { ano: '2005', periodo: '2005 e 2006', titulo: 'Monitoramento do ponto cego dos retrovisores', itens: ['1º lugar em Eletrônica na Mostratec', '3º lugar na Febrace', 'Milset, em Santiago (Chile)', 'Intel ISEF, em Indianápolis (EUA)'] },
  { ano: '2007', periodo: '2007', titulo: 'Identificação de sirenes para semáforos autônomos', itens: ['1º lugar na Febrace', 'Representou o país em Albuquerque (EUA)'] },
  { ano: '2011', periodo: '2011 e 2012', titulo: 'Monitoramento de áreas de risco de deslizamento', itens: ['Prêmio Crea-RS de inovação tecnológica na Mostratec', '1º lugar geral na Fecitep'] },
  { ano: '2013', periodo: '2013 e 2014', titulo: 'Ferramentas pedagógicas para crianças com necessidades especiais', itens: ['Feito no curso de Móveis', '1º lugar em Produção Industrial na 10ª MEP', '1º lugar na Fecitep'] },
  { ano: '2014', periodo: '2013 e 2014', titulo: 'Painéis feitos de acículas e estróbilos de pinheiro', itens: ['Medalha de prata na I-SWEEEP, em Houston (EUA)'] },
  { ano: '2016', periodo: '2016', titulo: 'Teclado para aprender o código braile', itens: ['1º lugar na MEP', '1º lugar na Fecitep'] },
  { ano: '2019', periodo: '2019', titulo: 'Prótese para animais impressa em 3D', itens: ['1º lugar na Mostra Científica Júnior da Faccat'], foto: 'escola/mostra-faccat', alt: 'Alunos e professores premiados seguram a bandeira azul do CIMOL' },
  { ano: '2025', periodo: '2025', titulo: 'Hackatime Taquara', itens: ['Aluno de Informática no grupo vencedor'] },
];

export const HISTORIA = [
  { ano: '1960', titulo: 'A escola é criada', texto: 'O trabalho pioneiro dos professores Fernando Carlos Sperber, Harald Alberto Bauer e Arnaldo de Freitas dá origem à Escola Industrial de Taquara, pelo Decreto nº 11.439, de 11 de julho. Bauer é o primeiro diretor.' },
  { ano: '1962', titulo: 'Nasce o nome CIMOL', texto: 'A escola passa a se chamar Escola Industrial Monteiro Lobato, em homenagem ao escritor. A sigla CIMOL fica conhecida em toda a região.' },
  { ano: '1970', titulo: 'A sinaleira com contador', texto: 'No começo da década, o mestre Bauer e seus alunos montam na escola o protótipo da primeira sinaleira com contador digital do Brasil.', foto: 'escola/museu', alt: 'Protótipo da sinaleira aceso no museu, com os números 18 e 46 nos contadores', id: 'museu' },
  { ano: '1978', titulo: 'Escola Estadual de 2º Grau', texto: 'Com a reorganização da rede, em 8 de novembro, o nome muda para Escola Estadual de 2º Grau Monteiro Lobato.' },
  { ano: '1989', titulo: 'Eletrônica e Mecânica', texto: 'São autorizadas as habilitações de Técnico em Eletrônica e de Técnico em Mecânica.' },
  { ano: '1991', titulo: 'Só ensino técnico', texto: 'As habilitações parciais terminam e a escola se torna essencialmente técnica.' },
  { ano: '2011', titulo: 'Chega a Informática', texto: 'O curso Técnico em Informática é autorizado.' },
  { ano: '2014', titulo: 'Química e Meio Ambiente', texto: 'Os dois cursos entram no currículo e a escola chega aos oito cursos de hoje.' },
];

export const ESPACOS = [
  { foto: 'escola/fachada', alt: 'Fachada azul e branca com o letreiro da Escola Técnica Estadual Monteiro Lobato', nome: 'Fachada', tipo: 'predio' },
  { foto: 'escola/laboratorio-eletronica', alt: 'Bancadas do laboratório de Eletrônica', nome: 'Laboratório de Eletrônica', tipo: 'laboratorio' },
  { foto: 'escola/oficina', alt: 'Oficina com furadeiras de bancada', nome: 'Oficina', tipo: 'oficina' },
  { foto: 'escola/laboratorio-bancadas', alt: 'Laboratório com fileiras de bancadas e bancos', nome: 'Laboratório com bancadas', tipo: 'laboratorio' },
  { foto: 'escola/sala-de-aula', alt: 'Sala de aula com carteiras azuis e quadro verde', nome: 'Sala de aula', tipo: 'predio' },
  { foto: 'escola/museu', alt: 'Museu da escola com o protótipo da sinaleira e máquinas antigas', nome: 'Museu Mestre Bauer', tipo: 'predio' },
  { foto: 'escola/laboratorio-componentes', alt: 'Laboratório com componentes eletrônicos nas prateleiras', nome: 'Laboratório de componentes', tipo: 'laboratorio' },
  { foto: 'escola/corredor', alt: 'Corredor da escola com portas das salas', nome: 'Corredor', tipo: 'predio' },
];

// Direção: site antigo. Confirmar se continua a mesma antes de publicar.
export const DIRECAO = [['Karine Kersting', 'Direção'], ['Gisele de Oliveira', 'Vice-direção'], ['Fabiana Albring', 'Vice-direção']];

// Exemplo: a lista real de documentos vem da secretaria.
export const DOCUMENTOS = [
  ['Matrícula', 'Documentos para a matrícula', 'pdf', '180 KB', '2026-12-10'], ['Matrícula', 'Calendário da 2ª chamada', 'pdf', '95 KB', '2026-12-10'],
  ['Calendário', 'Calendário escolar de 2027', 'pdf', '240 KB', '2026-12-18'], ['Calendário', 'Horários dos turnos', 'pdf', '88 KB', '2026-12-18'],
  ['Regras', 'Regimento escolar', 'pdf', '1,2 MB', '2025-03-04'], ['Regras', 'Projeto político-pedagógico', 'pdf', '2,8 MB', '2025-03-04'], ['Regras', 'Uso dos laboratórios e das oficinas', 'pdf', '310 KB', '2026-02-20'],
  ['Estágio', 'Termo de compromisso de estágio', 'docx', '64 KB', '2026-04-15'], ['Estágio', 'Ficha de avaliação do estágio', 'docx', '58 KB', '2026-04-15'],
];

// ------------------------------------------------------------------ área restrita: tudo de exemplo, com nomes inventados
export const TURMA = { codigo: 'INFO-2A-2027', curso: 'Técnico em Informática', modalidade: 'integrado', etapa: '2º ano', turno: 'Manhã', aluno: 'Marina Exemplo' };
export const PERIODOS = [['7h30', '8h20'], ['8h20', '9h10'], ['9h25', '10h15'], ['10h15', '11h05'], ['11h05', '11h55']];
export const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const P = { web: ['Programação Web', 'Prof. Rogério', 'Laboratório 3', 1], bd: ['Banco de Dados', 'Prof.ª Helena', 'Laboratório 2', 1], redes: ['Redes de Computadores', 'Prof. Caio', 'Laboratório 1', 1], ana: ['Análise de Sistemas', 'Prof.ª Júlia', 'Sala 12', 1],
  port: ['Língua Portuguesa', 'Prof.ª Sônia', 'Sala 12'], mat: ['Matemática', 'Prof. Valter', 'Sala 12'], fis: ['Física', 'Prof.ª Lúcia', 'Sala 12'], qui: ['Química', 'Prof. Ivan', 'Laboratório 5'], bio: ['Biologia', 'Prof.ª Rita', 'Sala 12'],
  hist: ['História', 'Prof. Edu', 'Sala 12'], geo: ['Geografia', 'Prof.ª Nair', 'Sala 12'], ing: ['Língua Inglesa', 'Prof.ª Bruna', 'Sala 12'], edf: ['Educação Física', 'Prof. Léo', 'Ginásio'], soc: ['Sociologia', 'Prof.ª Ana', 'Sala 12'], arte: ['Arte', 'Prof. Téo', 'Sala 7'] };
export const HORARIOS = [
  [P.port, P.port, P.web, P.web, P.mat], [P.bd, P.bd, P.fis, P.hist, P.ing], [P.web, P.web, P.mat, P.qui, P.geo], [P.redes, P.redes, P.redes, P.bio, P.port], [P.ana, P.ana, P.mat, P.edf, P.soc], [null, null, P.arte, P.arte, null],
];
export const COMUNICADOS = [
  { id: 1, tipo: 'Comunicado', titulo: 'Conselho de Classe do 1º trimestre', autor: 'Direção', data: '2027-03-09', novo: true, texto: ['O Conselho de Classe do 1º trimestre será em 7 de maio, das 13h30 às 18h, na sala dos professores.', 'As notas precisam estar no sistema da rede até 30 de abril. Quem tiver turma em mais de um curso participa por ordem de curso, conforme a pauta em anexo.'], anexos: [['Pauta do conselho', 'pdf', '120 KB'], ['Ficha de acompanhamento da turma', 'docx', '48 KB']] },
  { id: 2, tipo: 'Documento', titulo: 'Modelo do plano de ensino de 2027', autor: 'Supervisão', data: '2027-03-05', novo: true, texto: ['O plano de ensino deve ser entregue até 19 de março, pelo sistema da rede.', 'Use o modelo em anexo. A carga horária precisa bater com a grade do curso.'], anexos: [['Modelo do plano de ensino', 'docx', '72 KB'], ['Cargas horárias por curso', 'xlsx', '96 KB']] },
  { id: 3, tipo: 'Comunicado', titulo: 'Reserva dos laboratórios em março', autor: 'Coordenação de Informática', data: '2027-03-02', texto: ['A reserva dos laboratórios 1, 2 e 3 fecha toda sexta, às 12h, para a semana seguinte.'], anexos: [] },
  { id: 4, tipo: 'Documento', titulo: 'Escala de atendimento aos responsáveis', autor: 'Direção', data: '2027-02-24', texto: ['A escala vale para o 1º trimestre.'], anexos: [['Escala do 1º trimestre', 'pdf', '88 KB']] },
  { id: 5, tipo: 'Comunicado', titulo: 'Boas-vindas ao ano letivo', autor: 'Direção', data: '2027-02-15', texto: ['Bom começo de ano a toda a equipe.'], anexos: [] },
];
export const USUARIOS = [
  ['Marina Exemplo', 'marina@exemplo.com', '2027001', 'Estudante', 'INFO-2A-2027', 1], ['Rogério Exemplo', 'rogerio@exemplo.com', 'S-0142', 'Servidor', '', 1], ['Helena Exemplo', 'helena@exemplo.com', 'S-0098', 'Servidor', '', 1], ['Caio Exemplo', 'caio@exemplo.com', 'S-0110', 'Servidor', '', 0],
  ['Bianca Exemplo', 'bianca@exemplo.com', 'A-0003', 'Administrador', '', 1], ['Davi Exemplo', 'davi@exemplo.com', '2027014', 'Estudante', 'MEC-1A-2027', 1], ['Lara Exemplo', 'lara@exemplo.com', '2027022', 'Estudante', 'QUI-3A-2027', 1], ['Otávio Exemplo', 'otavio@exemplo.com', '2026118', 'Estudante', 'ELT-2A-2027', 0],
];
export const TURMAS = [
  ['INFO-1A-2027', 'Informática', 'integrado', '1º ano', 'Manhã', 32], ['INFO-2A-2027', 'Informática', 'integrado', '2º ano', 'Manhã', 28], ['INFO-1N-2027', 'Informática', 'concomitante', '1º semestre', 'Noite', 30], ['MEC-1A-2027', 'Mecânica', 'integrado', '1º ano', 'Manhã', 34],
  ['MEC-2N-2027', 'Mecânica', 'concomitante', '2º semestre', 'Noite', 26], ['QUI-3A-2027', 'Química', 'integrado', '3º ano', 'Tarde', 24], ['ELT-2A-2027', 'Eletrotécnica', 'integrado', '2º ano', 'Tarde', 27], ['MOV-1A-2027', 'Móveis', 'integrado', '1º ano', 'Tarde', 21],
];
export const CONTATOS = [
  { nome: 'Paula Exemplo', email: 'paula@exemplo.com', fone: '(51) 90000-0001', setor: 'Secretaria', data: '2027-03-10', hora: '8h12', lida: false, texto: 'Bom dia. Meu filho fez a matrícula em janeiro e ainda não recebeu o número. Como faço para consultar?' },
  { nome: 'Renato Exemplo', email: 'renato@exemplo.com', fone: '', setor: 'Cursos e inscrições', data: '2027-03-09', hora: '19h40', lida: false, texto: 'Boa noite. Já estou no 2º ano do Ensino Médio em outra escola. Posso fazer Mecânica à noite?' },
  { nome: 'Empresa Exemplo', email: 'rh@exemplo.com', fone: '(51) 90000-0002', setor: 'Estágio', data: '2027-03-09', hora: '14h05', lida: false, texto: 'Temos duas vagas de estágio para Eletrotécnica e gostaríamos de divulgar na escola.' },
  { nome: 'Tânia Exemplo', email: 'tania@exemplo.com', fone: '', setor: 'Direção', data: '2027-03-05', hora: '10h31', lida: true, respondida: true, texto: 'Gostaria de agendar uma visita ao museu com a minha turma do Ensino Fundamental.' },
];
// mais gente de exemplo, para a lista de usuários ter páginas
['Alice', 'Bento', 'Clara', 'Diego', 'Elisa', 'Felipe', 'Giovana', 'Heitor', 'Isabela', 'João', 'Kauã', 'Letícia', 'Miguel', 'Nicole', 'Paulo', 'Rafaela'].forEach((n, i) => {
  const email = `${n.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()}@exemplo.com`;
  USUARIOS.push(i % 4 === 3 ? [`${n} Exemplo`, email, `S-0${150 + i}`, 'Servidor', '', 1] : [`${n} Exemplo`, email, `20270${30 + i}`, 'Estudante', TURMAS[i % 8][0], i === 6 ? 0 : 1]);
});
// notícias que ainda não foram publicadas: só aparecem no /admin
export const RASCUNHOS = [
  { slug: 'museu-recebe-turma-da-rede-municipal', categoria: 'eventos-institucionais', data: '2027-03-09', foto: 'escola/museu', alt: 'Peças do Museu Mestre Bauer', titulo: 'Museu recebe turma da rede municipal', resumo: 'Vinte crianças conheceram a primeira sinaleira com contador digital do Brasil.', corpo: ['A visita foi na manhã de terça.', 'Texto em revisão.'], exemplo: true },
  { slug: 'palestra-sobre-estagio-em-abril', categoria: 'palestras', data: '2027-03-08', foto: 'escola/sala-de-aula', alt: 'Sala de aula com carteiras azuis e quadro verde', titulo: 'Palestra sobre estágio será em abril', resumo: 'O encontro é para as turmas de 3º ano.', corpo: ['Falta confirmar o dia com o palestrante.'], exemplo: true },
];
export const PAGINAS_ADMIN = [['Início', 'Chamada do topo, texto de "Como entrar" e destaque', '2026-12-18'], ['A escola', 'Apresentação, prêmios e números', '2026-12-18'], ['História', 'Linha do tempo e Museu Mestre Bauer', '2026-12-02'], ['Infraestrutura', 'Texto e galeria de fotos', '2026-11-20'], ['Equipe', 'Direção e coordenação dos cursos', '2026-11-20'], ['Documentos', 'Arquivos para baixar', '2026-12-18'], ['Contato', 'Endereço, telefones e mapa', '2026-10-30']];
