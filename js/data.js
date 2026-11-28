/* =====================================================================
   SEUS DADOS — edite apenas este arquivo para personalizar o portfólio.
   Tudo que aparece no site (nome, foto, projetos, contatos) vem daqui.
   Dica: use **texto** nos parágrafos do "sobre" para destacar em neon.
   ===================================================================== */
window.PORTFOLIO = {
  name: "Thiago Santos",
  // Texto do logo no menu (ex.: "joao.dev"). Vazio = usa suas iniciais.
  logo: "",
  // Frases que o efeito de digitação alterna no topo do site.
  roles: [
    "Desenvolvedor Full Stack",
    "PHP · JavaScript · MySQL",
    "Transformo ideias em código",
  ],
  tagline:
    "Crio aplicações web rápidas, bonitas e funcionais. Sou apaixonado por resolver problemas reais com tecnologia e estou pronto para o próximo desafio.",
  available: true, // mostra o selo "Disponível para novas oportunidades"

  // Sua foto: coloque o arquivo em assets/img/ (quadrada, mín. 600x600).
  // Enquanto o arquivo não existir, aparecem suas iniciais.
  photo: "assets/img/foto.jpg",

  // Currículo em PDF: coloque em assets/ e informe o caminho.
  // Vazio = o botão "Baixar currículo" fica escondido.
  resume: "",

  // Etiquetas flutuando ao redor da sua foto (até 4).
  heroChips: ["PHP", "JavaScript", "MySQL", "Git"],

  about: [
    "Olá! Sou **desenvolvedor web** e comecei a programar porque queria entender como as coisas funcionam por trás da tela. Hoje, transformo essa curiosidade em sistemas completos.",
    "Trabalho com **front-end e back-end**: da interface responsiva ao banco de dados. Gosto de código limpo, de boas práticas e de aprender algo novo a cada projeto.",
    "Estou em busca da minha **primeira oportunidade como programador**, onde eu possa contribuir com o time, evoluir rápido e entregar valor de verdade.",
  ],

  // Números de destaque (animados ao aparecer na tela).
  stats: [
    { value: 10, suffix: "+", label: "Projetos criados" },
    { value: 2, suffix: "+", label: "Anos programando" },
    { value: 12, suffix: "", label: "Tecnologias" },
    { value: 999, suffix: "+", label: "Xícaras de café" },
  ],

  skills: [
    { group: "Front-end", icon: "</>", items: ["HTML5", "CSS3", "JavaScript", "Responsividade", "Bootstrap"] },
    { group: "Back-end", icon: "{ }", items: ["PHP", "Node.js", "APIs REST", "MVC"] },
    { group: "Banco de dados", icon: "DB", items: ["MySQL", "SQL", "Modelagem de dados"] },
    { group: "Ferramentas", icon: ">_", items: ["Git", "GitHub", "VS Code", "XAMPP", "Figma"] },
  ],

  /* PROJETOS — os itens abaixo são EXEMPLOS. Substitua pelos seus!
     - image: print do projeto em assets/projetos/ (ex.: "assets/projetos/loja.webp").
              Vazio = aparece uma capa neon automática.
     - category: usado nos filtros (ex.: "Web", "Sistema", "API").
     - repo / demo: links do GitHub e do site no ar (vazio = botão some).
     - featured: true mostra o selo "Destaque". */
  projects: [
    {
      title: "Sistema de Gestão para Comércio",
      description:
        "Controle de estoque, vendas e clientes para pequenos negócios, com login, relatórios e painel administrativo.",
      image: "",
      category: "Sistema",
      tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      repo: "https://github.com/seuusuario/sistema-comercio",
      demo: "",
      featured: true,
    },
    {
      title: "API REST de Tarefas",
      description:
        "API com autenticação e CRUD completo de tarefas, documentada e pronta para ser consumida por qualquer front-end.",
      image: "",
      category: "API",
      tags: ["Node.js", "Express", "MySQL", "JWT"],
      repo: "https://github.com/seuusuario/api-tarefas",
      demo: "",
      featured: false,
    },
    {
      title: "Landing Page Responsiva",
      description:
        "Página de vendas moderna e otimizada para celular, com animações, formulário de contato e nota alta no Lighthouse.",
      image: "",
      category: "Web",
      tags: ["HTML", "CSS", "JavaScript"],
      repo: "https://github.com/seuusuario/landing-page",
      demo: "https://seuusuario.github.io/landing-page",
      featured: false,
    },
    {
      title: "Dashboard de Vendas",
      description:
        "Painel com gráficos interativos que mostra faturamento, produtos mais vendidos e metas do mês.",
      image: "",
      category: "Web",
      tags: ["JavaScript", "Chart.js", "PHP"],
      repo: "https://github.com/seuusuario/dashboard",
      demo: "",
      featured: false,
    },
  ],

  // Experiência, cursos e formação (do mais recente para o mais antigo).
  timeline: [
    {
      period: "2025 — Atual",
      title: "Desenvolvedor Freelancer",
      place: "Autônomo",
      description: "Criação de sites e sistemas sob medida para pequenos negócios da região.",
    },
    {
      period: "2024 — 2026",
      title: "Análise e Desenvolvimento de Sistemas",
      place: "Nome da Faculdade",
      description: "Lógica, banco de dados, engenharia de software e desenvolvimento web.",
    },
    {
      period: "2023",
      title: "Curso de Desenvolvimento Web",
      place: "Nome da Escola / Plataforma",
      description: "HTML, CSS, JavaScript e PHP com projetos práticos.",
    },
  ],

  contact: {
    email: "thiagosantos77@hotmail.com",
    github: "https://github.com/TAS777",
    linkedin: "https://www.linkedin.com/in/thiago-santos-8b64b316a",
    whatsapp: "", // ex.: "5511999999999" (com DDI e DDD, só números)
    message:
      "Estou aberto a vagas de desenvolvedor júnior, estágio e projetos freelance. Me chame para conversar, eu respondo rápido!",
  },
};
