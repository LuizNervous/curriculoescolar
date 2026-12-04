export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  status: string;
  summary: string;
  problemSolved: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  previewDomain: string;
  previewHighlights: string[];
  accentTone: 'cobalt' | 'lime' | 'ink';
}

export interface SkillItem {
  id: string;
  name: string;
  group: 'frontend' | 'backend' | 'design';
  groupLabel: string;
  summary: string;
  usedIn: string[];
}

export interface TimelineLink {
  label: string;
  href: string;
  kind: 'live' | 'repo';
}

export interface TimelineMedia {
  src?: string;
  alt: string;
  domain: string;
}

export interface TimelineItem {
  step: string;
  label: string;
  status: 'done' | 'current' | 'next';
  period: string;
  title: string;
  place: string;
  description: string;
  highlights: string[];
  links?: TimelineLink[];
  media?: TimelineMedia[];
  upcoming?: boolean;
}

export const profile = {
  fullName: 'Luiz Gustavo Castro Neves',
  firstName: 'Luiz Gustavo',
  shortMark: 'LG',
  location: 'Assis Chateaubriand, PR',
  institution: 'IFPR — Campus Assis Chateaubriand',
  institutionUrl: 'https://ifpr.edu.br/assis-chateaubriand/',
  course: 'Ensino Médio integrado ao Técnico em Informática e Programação para Web',
  gradeNow: '2º ano em andamento (indo para o 3º ano)',
  email: 'luiz.gu.neves@gmail.com',
  githubUrl: 'https://github.com/LuizNervous',
  githubHandle: '@LuizNervous',
  formspreeAction: 'https://formspree.io/f/mjknakea',
  duolingoDays: 990,
  englishSummary: 'Inglês intermediário com certificado',
} as const;

export const projects: ProjectItem[] = [
  {
    id: 'ifhub',
    name: 'IFHub',
    tagline: 'Repositório vivo para projetos e PFCs de Informática do IFPR.',
    category: 'Plataforma acadêmica',
    year: '2026',
    status: 'No ar',
    summary:
      'Desenvolvido para catalogar e preservar projetos pessoais e Projetos Finais de Curso (PFC) dos estudantes do curso de Informática do IFPR.',
    problemSolved:
      'Nasceu de uma realidade que quase todo aluno conhece: projetos finais que ficam esquecidos na gaveta ou que ninguém consegue abrir porque perdeu o link. No IFHub, cada projeto permanece encontrável e acessível.',
    stack: ['React', 'Node.js', 'SQL', 'Figma', 'CSS3'],
    liveUrl: 'https://ifhub-assis.vercel.app/',
    repoUrl: 'https://github.com/LuizNervous/IFHub',
    previewDomain: 'ifhub-assis.vercel.app',
    previewHighlights: [
      'Acervo centralizado de PFCs e projetos pessoais do curso',
      'Busca direta para evitar links perdidos depois da entrega',
      'Vitrine pública para inspirar novas turmas do campus',
    ],
    accentTone: 'cobalt',
  },
  {
    id: 'guia-assis',
    name: 'Guia Assis',
    tagline: 'Projeto Final de Curso dedicado à cidade de Assis Chateaubriand.',
    category: 'Projeto Final de Curso (PFC)',
    year: '2026',
    status: 'No ar',
    summary:
      'Aplicação web criada como Projeto Final de Curso (PFC) para reunir informações locais e facilitar a descoberta de serviços e pontos de referência em Assis Chateaubriand.',
    problemSolved:
      'Organiza dados locais em uma navegação objetiva e responsiva, pensada desde o protótipo no Figma para funcionar bem tanto no celular quanto no computador.',
    stack: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Figma'],
    liveUrl: 'https://site-guia-assis.vercel.app',
    repoUrl: 'https://github.com/LuizNervous/PFCguiadeAssis',
    previewDomain: 'site-guia-assis.vercel.app',
    previewHighlights: [
      'Desenvolvido integralmente como PFC no IFPR',
      'Interface focada em leitura rápida no celular e desktop',
      'Código aberto disponível no GitHub para consulta',
    ],
    accentTone: 'lime',
  },
  {
    id: 'mostra-ifpr',
    name: 'Mostra de Informática IFPR',
    tagline: 'Vitrine digital para apresentar a produção do curso na Mostra de Cursos.',
    category: 'Evento acadêmico',
    year: '2026',
    status: 'No ar',
    summary:
      'Site construído especialmente para a Mostra do Curso de Informática do IFPR, reunindo em um só endereço os projetos pessoais e os PFCs produzidos pelos estudantes.',
    problemSolved:
      'Durante a Mostra, visitantes e futuros alunos conseguem explorar rapidamente o que se aprende e se constrói no curso, conectando projetos práticos em uma apresentação unificada.',
    stack: ['Astro', 'HTML5', 'CSS3', 'JavaScript', 'Figma'],
    liveUrl: 'https://mostracurso.netlify.app/',
    repoUrl: 'https://github.com/LuizNervous/aMostraDeCurso2026',
    previewDomain: 'mostracurso.netlify.app',
    previewHighlights: [
      'Curadoria de projetos pessoais e PFCs da turma',
      'Criado para apresentação ao vivo na Mostra do Curso',
      'Estrutura leve pensada para navegação rápida em estande',
    ],
    accentTone: 'ink',
  },
];

export const skills: SkillItem[] = [
  {
    id: 'react',
    name: 'React',
    group: 'frontend',
    groupLabel: 'Front-end',
    summary: 'Criação de interfaces reativas com componentes reutilizáveis e estado bem organizado.',
    usedIn: ['ifhub', 'guia-assis'],
  },
  {
    id: 'astro',
    name: 'Astro',
    group: 'frontend',
    groupLabel: 'Front-end',
    summary: 'Sites rápidos focados em conteúdo, roteamento por arquivos e zero JavaScript desnecessário.',
    usedIn: ['mostra-ifpr'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    group: 'frontend',
    groupLabel: 'Front-end',
    summary: 'Lógica de interface, interatividade no DOM, animações responsivas e integração com APIs.',
    usedIn: ['ifhub', 'guia-assis', 'mostra-ifpr'],
  },
  {
    id: 'html-css',
    name: 'HTML5 & CSS3',
    group: 'frontend',
    groupLabel: 'Front-end',
    summary: 'Marcação semântica, layouts responsivos com Grid e Flexbox e cuidado com acessibilidade.',
    usedIn: ['ifhub', 'guia-assis', 'mostra-ifpr'],
  },
  {
    id: 'node',
    name: 'Node.js',
    group: 'backend',
    groupLabel: 'Back-end e Dados',
    summary: 'Construção de rotas, serviços back-end e automação de ferramentas no ecossistema JavaScript.',
    usedIn: ['ifhub'],
  },
  {
    id: 'sql',
    name: 'SQL',
    group: 'backend',
    groupLabel: 'Back-end e Dados',
    summary: 'Modelagem relacional, consultas estruturadas e persistência de dados para aplicações web.',
    usedIn: ['ifhub'],
  },
  {
    id: 'dart',
    name: 'Dart',
    group: 'backend',
    groupLabel: 'Back-end e Dados',
    summary: 'Base de lógica orientada a objetos e prototipação de aplicações fora do navegador.',
    usedIn: [],
  },
  {
    id: 'figma',
    name: 'Figma',
    group: 'design',
    groupLabel: 'Design e Fluxo',
    summary: 'Wireframes, protótipos de tela e definição de hierarquia visual antes de abrir o editor.',
    usedIn: ['ifhub', 'guia-assis', 'mostra-ifpr'],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    group: 'design',
    groupLabel: 'Design e Fluxo',
    summary: 'Versionamento de código, histórico organizado, publicação de repositórios e trabalho em equipe.',
    usedIn: ['ifhub', 'guia-assis', 'mostra-ifpr'],
  },
  {
    id: 'ui-ux',
    name: 'UI/UX & Acessibilidade',
    group: 'design',
    groupLabel: 'Design e Fluxo',
    summary: 'Contraste legível, navegação por teclado, adaptação mobile e fluxos claros para quem usa.',
    usedIn: ['ifhub', 'guia-assis', 'mostra-ifpr'],
  },
];

export const timeline: TimelineItem[] = [
  {
    step: '01',
    label: 'Base no IFPR',
    status: 'current',
    period: 'Em andamento · 2º ano',
    title: 'Técnico em Informática e Programação para Web',
    place: 'IFPR — Campus Assis Chateaubriand',
    description:
      'Formação integrada ao Ensino Médio combinando fundamentos de programação, banco de dados SQL, desenvolvimento web com React, Astro e Node.js, além de prototipação no Figma.',
    highlights: ['HTML5, CSS3, JavaScript e Dart', 'React, Astro, Node.js e SQL', 'Figma, Git e GitHub'],
    links: [
      { label: 'Site do IFPR Campus Assis', href: 'https://ifpr.edu.br/assis-chateaubriand/', kind: 'live' },
    ],
  },
  {
    step: '02',
    label: 'Mostra de Informática',
    status: 'done',
    period: '2026',
    title: 'Site e participação na Mostra do Curso de Informática',
    place: 'Mostra de Cursos do IFPR',
    description:
      'Desenvolvi o site apresentado na Mostra do Curso de Informática reunindo projetos pessoais e PFCs da turma para apresentar o curso à comunidade e a futuros estudantes.',
    highlights: ['Curadoria de projetos e PFCs', 'Apresentação pública no evento'],
    links: [
      { label: 'Abrir site da Mostra', href: 'https://mostracurso.netlify.app/', kind: 'live' },
      { label: 'Ver no GitHub', href: 'https://github.com/LuizNervous/aMostraDeCurso2026', kind: 'repo' },
    ],
    media: [{ alt: 'Site da Mostra do Curso de Informática', domain: 'mostracurso.netlify.app' }],
  },
  {
    step: '03',
    label: 'IFHub + PFC',
    status: 'done',
    period: '2026',
    title: 'Criação do IFHub e do PFC Guia Assis',
    place: 'Projetos práticos e PFC',
    description:
      'Tirei do papel duas entregas completas publicadas na web: o IFHub, para impedir que projetos de alunos desapareçam depois da entrega, e o Guia Assis como Projeto Final de Curso.',
    highlights: ['Publicação em produção na Vercel', 'Código aberto no GitHub'],
    links: [
      { label: 'Abrir IFHub', href: 'https://ifhub-assis.vercel.app/', kind: 'live' },
      { label: 'Abrir Guia Assis', href: 'https://site-guia-assis.vercel.app', kind: 'live' },
      { label: 'GitHub IFHub', href: 'https://github.com/LuizNervous/IFHub', kind: 'repo' },
      { label: 'GitHub Guia Assis', href: 'https://github.com/LuizNervous/PFCguiadeAssis', kind: 'repo' },
    ],
    media: [
      { src: '/imagens/projetos/ifhub.png', alt: 'Página inicial do IFHub', domain: 'ifhub-assis.vercel.app' },
      { src: '/imagens/projetos/guia-assis.jpg', alt: 'Página inicial do Guia Assis', domain: 'site-guia-assis.vercel.app' },
    ],
  },
  {
    step: '04',
    label: '3º ano',
    status: 'next',
    period: 'Próximo ano · 3º ano',
    title: 'Projeto de Redação e Gêneros Textuais',
    place: 'IFPR — Novo ciclo acadêmico',
    description:
      'Rumo ao 3º ano do curso técnico, vou integrar um projeto voltado ao ensino de como fazer redação e gêneros textuais — conectando minha base de tecnologia com comunicação e educação.',
    highlights: ['Escrita e gêneros textuais', 'Interdisciplinaridade entre TI e comunicação'],
    upcoming: true,
  },
];

export const languages = [
  {
    name: 'Português',
    level: 'Nativo',
    detail: 'Comunicação técnica, escrita acadêmica e apresentações de projetos.',
  },
  {
    name: 'Inglês',
    level: 'Intermediário · Certificado',
    detail:
      'Leitura constante de documentações técnicas, cursos com certificação concluída e prática diária há 990 dias no Duolingo.',
  },
] as const;
