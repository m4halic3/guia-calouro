/* Tudo o que muda a cada semestre fica neste arquivo. */

const ATUALIZADO = "30/12/2026";

/* foto: nome do arquivo em assets/fotos (ex.: "anderson.jpg"). Use só com autorização. */
const PROFESSORES = {
  ana:      { nome: "Ana Lucia Feliciano", email: "ana.feliciano@ifsp.edu.br", foto: "" },
  anderson: { nome: "Anderson Bernardo de Almeida", email: "anderson.almeida@ifsp.edu.br", foto: "" },
  andressa: { nome: "Andressa Silverio Terra Franca de Campos", email: "andressa.silverio@ifsp.edu.br", foto: "" },
  carlos:   { nome: "Carlos Henrique da Silva Santos", email: "carlos.santos@ifsp.edu.br", foto: "" },
  carolina: { nome: "Carolina Moya Fiorelli", email: "carolina.fiorelli@ifsp.edu.br", foto: "" },
  danilo:   { nome: "Danilo Camargo Bueno", email: "danilocbueno@ifsp.edu.br", foto: "" },
  eline:    { nome: "Eline Faliane de Araujo Welter", email: "elinewelter@ifsp.edu.br", foto: "" },
  fabiana:  { nome: "Fabiana Zilocchi Marcondes", email: "profzilocchi@ifsp.edu.br", foto: "" },
  flavio:   { nome: "Flavio Mania", email: "flavio.mania@ifsp.edu.br", foto: "" },
  gerson:   { nome: "Gerson Nunho Carriel", email: "gerson.carriel@ifsp.edu.br", foto: "" },
  marisa:   { nome: "Marisa Sormani Bastos", email: "marisa.sormani@ifsp.edu.br", foto: "" },
  ramiro:   { nome: "Ramiro Tadeu Wisnieski", email: "ramiro@ifsp.edu.br", foto: "" },
  renato:   { nome: "Renato Franchi Lopes dos Santos", email: "renato.itp@ifsp.edu.br", foto: "" },
  victor:   { nome: "Prof. Victor", email: "", foto: "" },
  wilton:   { nome: "Wilton Moreira Ferraz Junior", email: "wilton.jr@ifsp.edu.br", foto: "" }
};

/* Plantão de atendimento docente, 1º semestre de 2026 */
const PLANTAO = {
  anderson: "Qui 16:30–17:30",
  andressa: "Seg 14:30–15:30 · Qua 18:20–18:50",
  carlos: "Qua 17:05–18:05",
  danilo: "Seg 14:00–15:00 · Ter 9:00–10:50",
  eline: "Seg 14:00–15:00 · Ter 9:00–10:50",
  fabiana: "Seg 11:00–12:00 · Qua 17:30–18:30",
  flavio: "Ter 15:30–17:30 · Qua 14:30–15:30 e 17:30–18:30",
  gerson: "Seg 17:50–18:50 · Qui 17:50–18:50",
  marisa: "Qui 17:15–18:45",
  ramiro: "Qua 14:25–15:25",
  renato: "Seg 13:00–15:00 · Qua 14:00–16:00",
  wilton: "Qui 15:00–17:00"
};

const BLOCOS = ["18:50 – 20:30", "20:45 – 22:25"];
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

/* aula: [nome, código, chave do professor] · cada dia tem [1º bloco, 2º bloco] */
const lab = ["Banco de Dados 2", "ITPBND2", "flavio"];
const web2 = ["Programação para Web 2", "ITPPRW2", "danilo"];
const poo = ["Programação Orientada a Objetos", "ITPPROO", "gerson"];
const ed = ["Estrutura de Dados", "ITPESDD", "carlos"];
const ext4 = ["Atividades de Extensão 4", "ITPEXT4", "gerson"];
const web4 = ["Programação para Web 4", "ITPPRW4", "danilo"];
const apm = ["Introdução a Aprendizado de Máquina", "ITPAPMA", "carlos"];
const mob = ["Desenvolvimento para Sistemas Móveis", "ITPDSSM", "wilton"];
const arq = ["Arquitetura de Computadores", "ITPARCP", "anderson"];
const log = ["Lógica de Programação", "ITPLGAL", "wilton"];
const mat = ["Fundamentos de Matemática Elementar", "ITPFMTE", "victor"];

const HORARIOS = {
  "1": {
    sala: "Auditório INFO",
    grade: [
      [["Tecnologia e Sociedade", "ITPTCSC", "ana"], ["Marketing Digital", "ITPMKDG", "gerson"]],
      [arq, arq],
      [["Inglês Instrumental", "ITPININ", "fabiana"], ["Português Instrumental", "ITPPTIN", "carolina"]],
      [log, log],
      [mat, mat]
    ],
    ead: []
  },
  "3": {
    sala: "LabInfo 40",
    grade: [
      [lab, lab],
      [web2, web2],
      [["Administração de Redes", "ITPADRD", "ramiro"], ["Atividades de Extensão 2", "ITPEXT2", "eline"]],
      [poo, poo],
      [ed, ed]
    ],
    ead: [["Metodologia da Pesquisa Científica", "ITPMTPQ", "ramiro", 2]]
  },
  "5": {
    sala: "LabInfo A",
    grade: [[null, null], [ext4, ext4], [web4, web4], [apm, apm], [mob, mob]],
    ead: [
      ["Computação em Nuvem", "ITPPLPW", "flavio", 2],
      ["Engenharia de Software 2", "ITPENS2", "gerson", 4]
    ]
  }
};

/* Matriz curricular: [código, nome, aulas por semana, [pré-requisitos], EaD?] */
const MATRIZ = [
  [["ITPFMTE","Fundamentos de Matemática Elementar",4],["ITPMKDG","Marketing Digital",2],["ITPTCSC","Tecnologia e Sociedade",2],["ITPPTIN","Português Instrumental",2],["ITPLGAL","Lógica e Algoritmos",4],["ITPARCP","Arquitetura de Computadores",4],["ITPININ","Inglês Instrumental",2]],
  [["ITPSTOP","Sistemas Operacionais",2],["ITPFDRD","Fundamentos de Redes",4],["ITPPRW1","Programação para Web 1",2],["ITPEXT1","Atividades de Extensão 1",4],["ITPBND1","Banco de Dados 1",4],["ITPLBPG","Laboratório de Programação",4,["ITPLGAL"]]],
  [["ITPEXT2","Atividades de Extensão 2",2],["ITPESDD","Estrutura de Dados",4,["ITPLBPG"]],["ITPPRW2","Programação para Web 2",4,["ITPPRW1"]],["ITPADRD","Administração de Redes",2,["ITPFDRD"]],["ITPPROO","Programação Orientada a Objetos",4,["ITPLBPG"]],["ITPMTPQ","Metodologia da Pesquisa Científica",2,[],true],["ITPBND2","Banco de Dados 2",4,["ITPBND1"]]],
  [["ITPPRTC","Gerência de Projetos de Tecnologia",4,[],true],["ITPEMPR","Empreendedorismo",2],["ITPPRW3","Programação para Web 3",4,["ITPPRW2"]],["ITPENS1","Engenharia de Software 1",4],["ITPPBEA","Probabilidade e Estatística Aplicada",4,["ITPFMTE","ITPLBPG"]],["ITPPIHC","Projeto de Interação Humano-Computador",2,[],true],["ITPEXT3","Atividades de Extensão 3",2]],
  [["ITPPRW4","Programação para Web 4",4,["ITPPRW3"]],["ITPDSSM","Desenvolvimento para Sistemas Móveis",4,["ITPPROO"]],["ITPPLPW","Computação em Nuvem",2,[],true],["ITPENS2","Engenharia de Software 2",4,[],true],["ITPEXT4","Atividades de Extensão 4",4],["ITPAPMA","Introdução a Aprendizado de Máquina",4,["ITPPBEA"]]],
  [["ITPDSPW","Desenvolvimento de Projetos Web",4,["ITPPRW4"]],["ITPSERD","Segurança de Redes",4,["ITPADRD"]],["ITPTESC","Tópicos Especiais em Computação",5,["ITPPRW3","ITPBND2"],true],["ITPIIOT","Introdução a IoT",4,["ITPLBPG","ITPADRD"]],["ITPEXT5","Atividades de Extensão 5",4]]
];

/* [grupo, setor ou função, pessoa, e-mail] */
const SETORES = [
  ["Coordenação do curso", "Coordenação de TSI", "Prof. Dr. Wilton Moreira Ferraz Junior", "tsi.itp@ifsp.edu.br"],
  ["Secretaria e ensino", "Registros Acadêmicos (CRA)", "Leonardo Tadashi Pereira Ono", "cra.itp@ifsp.edu.br"],
  ["Secretaria e ensino", "Apoio ao Ensino (CAE)", "Fabio Souza Romanello", "cae.itp@ifsp.edu.br"],
  ["Apoio ao estudante", "Coordenadoria Sociopedagógica (CSP)", "Elzafran Santos Sousa Lourenço", "csp.itp@ifsp.edu.br"],
  ["Apoio ao estudante", "Técnico em Assuntos Educacionais", "Moab Luiz da Costa", "moabcosta@ifsp.edu.br"],
  ["Apoio ao estudante", "Pedagoga", "Cristiane Aparecida Machado de Paula", "cristianemachado@ifsp.edu.br"],
  ["Apoio ao estudante", "Psicóloga", "Josiane de Paula Jorge", "josianepjorge@ifsp.edu.br"],
  ["Apoio ao estudante", "Assistente Social", "Renata Reis dos Santos", "renata.reis@ifsp.edu.br"],
  ["Apoio ao estudante", "NAPNE", "Jussara Cristina Rodrigues da Silva", "jussarasilva@ifsp.edu.br"],
  ["Apoio ao estudante", "Intérprete de Libras", "Greice Pinheiro", "greice.pinheiro@ifsp.edu.br"],
  ["Campus", "Biblioteca · (15) 3376-9945", "Atendimento das 8h às 22h", "biblioteca_itp@ifsp.edu.br"]
];
