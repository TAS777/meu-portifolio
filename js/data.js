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
    "PHP · JavaScript · Laravel · Vue",
    "Apps Android com Capacitor",
    "Desenvolvo com IA no Claude Code",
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
  heroChips: ["PHP", "JavaScript", "Android", "Claude Code"],

  // Palavras destacadas com cor própria nas frases e nas etiquetas acima.
  // Tons disponíveis (cores em css/style.css): android, js, php, claude.
  highlights: {
    "Android": "android",
    "JavaScript": "js",
    "PHP": "php",
    "Claude Code": "claude",
  },

  about: [
    "Olá! Sou **desenvolvedor web** e comecei a programar porque queria entender como as coisas funcionam por trás da tela. Hoje, transformo essa curiosidade em sistemas completos.",
    "Trabalho com **front-end e back-end**: da interface responsiva ao banco de dados. Gosto de código limpo, de boas práticas e de aprender algo novo a cada projeto.",
    "Estou em busca da minha **primeira oportunidade como programador**, onde eu possa contribuir com o time, evoluir rápido e entregar valor de verdade.",
  ],

  // Números de destaque (animados ao aparecer na tela).
  stats: [
    { value: 15, suffix: "+", label: "Projetos criados" },
    { value: 3, suffix: "+", label: "Anos programando" },
    { value: 50, suffix: "+", label: "Tecnologias" },
    { value: 999, suffix: "+", label: "Xícaras de café" },
  ],

  // Levantado a partir dos projetos reais (htdocs): manifests, imports e CDNs.
  skills: [
    { group: "Front-end", icon: "</>", items: ["HTML5", "CSS3", "JavaScript (ES Modules)", "TypeScript", "Vue 3", "Pinia", "Vue Router", "Tailwind CSS", "Bootstrap", "Vite", "PWA / Service Worker"] },
    { group: "Back-end", icon: "{ }", items: ["PHP 8", "Laravel", "Laravel Sanctum", "APIs REST", "MVC", "Composer", "PHPMailer", "Cron jobs", "Python", "Flask"] },
    { group: "Banco de dados", icon: "DB", items: ["MySQL / MariaDB", "PostgreSQL", "Supabase (Auth + RLS)", "SQLite", "PowerSync (offline-first)", "PDO", "Modelagem de dados"] },
    { group: "Mobile", icon: "[▯]", items: ["Capacitor (Android)", "Plugins nativos em Java", "GPS / Geolocalização", "Push Notifications (Firebase)", "Leitor de código de barras (ML Kit)"] },
    { group: "IA & Dados", icon: "AI", items: ["API Claude (Anthropic)", "API OpenAI", "face-api.js", "MediaPipe", "ONNX Runtime Web", "Pandas", "Chart.js"] },
    { group: "Mapas & Integrações", icon: "◎", items: ["MapLibre GL", "Leaflet", "PMTiles", "Mercado Pago", "Google Auth", "Zod"] },
    { group: "Qualidade & Testes", icon: "✓", items: ["Vitest", "PHPUnit", "Playwright", "ESLint", "Prettier", "Laravel Pint"] },
    { group: "Ferramentas", icon: ">_", items: ["Git", "GitHub", "VS Code", "XAMPP", "npm", "Claude Code"] },
  ],

  /* PROJETOS — levantados da pasta htdocs.
     - image: capa do projeto, ideal 1280x720 (16:9). Vazio = capa neon automática.
     - imageFit: "contain" mostra a imagem inteira (use se ela não for 16:9).
     - repo / demo: links do GitHub e do site no ar (vazio = botão some).
     - featured: true mostra o selo "Destaque". */
  projects: [
    {
      title: "Meu Driver — App para Motoristas",
      description:
        "App completo para motoristas de aplicativo: rastreamento de corridas por GPS em tempo real (inclusive em segundo plano), controle de ganhos e gastos, metas, relatórios, ranking, comunidade e preço de combustível (ANP).",
      image: "assets/img/apps/meu-driver/capa.jpg",
      imageFit: "contain", // capa 2:1 inteira, sem cortar os textos das bordas
      category: "Mobile",
      tags: ["PHP", "MySQL", "Capacitor", "Android", "MapLibre GL", "Firebase Push", "PWA"],
      repo: "",
      demo: "",
      featured: true,
    },
    {
      title: "Comprador Inteligente",
      description:
        "Assistente de compras de supermercado offline-first: listas, leitor de código de barras, orçamento, comparação de preços e sugestões inteligentes, com sincronização na nuvem.",
      image: "assets/img/apps/comprador-inteligente/comprador.jpg",
      category: "Mobile",
      tags: ["Vue 3", "TypeScript", "Tailwind", "Supabase", "PowerSync", "SQLite", "Vitest"],
      repo: "",
      demo: "",
      featured: true,
    },
    {
      title: "Reconhecimento Facial com Prova de Vida",
      description:
        "Controle de acesso escolar por reconhecimento facial 100% no aparelho, com prova de vida anti-fraude, criptografia AES-256 via Android Keystore, modo totem e foco em LGPD.",
      image: "assets/img/apps/controle-de-acesso/controle-de-acesso.jpg",
      category: "IA",
      tags: ["JavaScript", "face-api.js", "MediaPipe", "ONNX", "Capacitor", "Java"],
      repo: "",
      demo: "",
      featured: true,
    },
    {
      title: "Loja Virtual (Web + Android)",
      description:
        "E-commerce instalável por empresa, com API REST, painel administrativo com permissões, pagamentos via Mercado Pago e app Android próprio.",
      image: "assets/img/apps/loja-virtual/loja-virtual.jpg",
      category: "Sistema",
      tags: ["Laravel", "PHP 8.4", "Vue 3", "TypeScript", "MariaDB", "Sanctum", "PHPUnit", "Playwright"],
      repo: "",
      demo: "",
      featured: false,
    },
    {
      title: "Reserva Direta — Atendimento com IA",
      description:
        "Atendente virtual para agências de turismo que responde turistas em vários idiomas e organiza reservas, com painel de conversas.",
      image: "",
      category: "IA",
      tags: ["PHP", "API Claude", "Guzzle", "SQLite"],
      repo: "",
      demo: "",
      featured: false,
    },
    {
      title: "Fluxo Financeiro",
      description:
        "Sistema de controle financeiro pessoal com dashboard, gastos fixos, dívidas, cartão de crédito, geração de PDF e recuperação de senha por e-mail.",
      image: "",
      category: "Sistema",
      tags: ["PHP", "MySQL", "JavaScript", "PHPMailer", "mPDF", "OpenAI"],
      repo: "",
      demo: "",
      featured: false,
    },
    {
      title: "Portal de Afiliados",
      description:
        "Site de reviews e vitrine de produtos com blog, quiz de recomendação com captura de leads, rastreamento de cliques e painel admin.",
      image: "",
      category: "Web",
      tags: ["PHP", "MySQL", "MVC", "SEO"],
      repo: "",
      demo: "",
      featured: false,
    },
    {
      title: "Análise de Dados com Python",
      description:
        "Aplicação web que processa datasets públicos e exibe estatísticas e gráficos interativos.",
      image: "",
      category: "Dados",
      tags: ["Python", "Flask", "Pandas", "Chart.js"],
      repo: "",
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
