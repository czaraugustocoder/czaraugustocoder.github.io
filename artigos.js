/* =====================================================================
   NOTAS DE CESAR — lista de artigos
   ---------------------------------------------------------------------
   Cada artigo é uma página em artigos/<id>.html (use taxi-driver.html
   como modelo) com a capa em artigos/img/. Depois, cole um bloco
   NO TOPO desta lista para ele aparecer na página inicial.
   Campo opcional: foco: "center 30%" → qual parte da capa aparece no card.
   ===================================================================== */

const ARTIGOS = [
  {
    id: "gran-torino",
    editoria: "Cultura · Cinema",
    titulo: "Gran Torino, síntese da carreira cinematográfica de Clint Eastwood",
    linha: "O homem que moldou a imagem do machão de poucas palavras do cinema também soube desmontá-lo",
    data: "Dezembro/2026",
    capa: "artigos/img/gran-torino-capa.jpg",
    alt: "Clint Eastwood como Walt Kowalski, de camiseta escura, apontando um rifle à noite em Gran Torino",
    foco: "80% 30%"
  },
  {
    id: "do-fio-ao-agente",
    editoria: "Computação · História · Sociedade",
    titulo: "Do fio ao agente",
    linha: "Dos cartões perfurados aos agentes de IA: uma breve história de como aprendemos a dar ordens às máquinas",
    data: "Dezembro/2026",
    capa: "artigos/img/do-fio-ao-agente-capa.jpg",
    alt: "Ilustração em mosaico de um fio dourado que atravessa a história da programação, do tear de Jacquard aos agentes de IA"
  },
  {
    id: "poderoso-chefao-maquiavel",
    editoria: "Cultura · Cinema · Filosofia",
    titulo: "O Poderoso Chefão sob uma perspectiva maquiavélica",
    linha: "Maquiavel teria aprovado ou desaprovado as ações de Michael Corleone para manter seu poder?",
    data: "Novembro/2026",
    capa: "artigos/img/poderoso-chefao-maquiavel-capa.jpg",
    alt: "Al Pacino como Michael Corleone sentado à mesa de jantar em O Poderoso Chefão",
    foco: "center 30%"
  },
  {
    id: "matematica-dos-jogos-de-azar",
    editoria: "Cultura · Cinema · Matemática",
    titulo: "A Matemática dos Jogos de Azar",
    linha: "Ace Rothstein diz que o cassino sempre ganha. A estatística mostra que não é só uma frase de efeito",
    data: "Novembro/2026",
    capa: "artigos/img/matematica-dos-jogos-de-azar-capa.jpg",
    alt: "Robert De Niro de braços cruzados no salão de um cassino em Cassino",
    foco: "center 25%"
  },
  {
    id: "bastardos-inglorios-bayes",
    editoria: "Cultura · Cinema",
    titulo: "Bastardos Inglórios e o Teorema de Bayes",
    linha: "Como o major Hellstrom podia ter tanta certeza a partir de um simples gesto de mão? A estatística ajuda a responder",
    data: "Novembro/2026",
    capa: "artigos/img/bastardos-inglorios-capa.jpg",
    alt: "Michael Fassbender e August Diehl à mesa da taverna em Bastardos Inglórios"
  },
  {
    id: "a-estrada",
    editoria: "Cultura · Cinema · Filosofia",
    titulo: "A Estrada",
    linha: "Se Thomas Hobbes fosse vivo, usaria A Estrada como peça argumentativa em Leviatã",
    data: "Novembro/2026",
    capa: "artigos/img/a-estrada-capa.jpg",
    alt: "Viggo Mortensen e Kodi Smit-McPhee em A Estrada"
  },
  {
    id: "onde-os-fracos-nao-tem-vez",
    editoria: "Cultura · Cinema · Filosofia",
    titulo: "Onde os Fracos Não Têm Vez",
    linha: "O niilismo em um clássico moderno dos irmãos Coen",
    data: "Março/2026",
    capa: "artigos/img/onde-os-fracos-capa.jpg",
    alt: "Tommy Lee Jones, Javier Bardem e Josh Brolin em Onde os Fracos Não Têm Vez"
  },
  {
    id: "taxi-driver",
    editoria: "Cultura · Cinema · Sociedade",
    titulo: "50 anos de ‘Taxi Driver’",
    linha: "Onde estaria Travis Bickle na era das redes sociais?",
    data: "Fevereiro/2026",
    capa: "artigos/img/taxi-driver-capa.jpg",
    alt: "Travis Bickle, personagem de Robert De Niro, numa sala de cinema"
  }
];
