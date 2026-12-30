export type PageId =
  | 'home'
  | 'sobre'
  | 'solucoes'
  | 'portfolio'
  | 'orcamento'
  | 'contactos';

export interface GlassPreset {
  id: 'extra-claro' | 'fosco' | 'azul-profundo' | 'verde-agua';
  label: string;
  spec: string;
  color: string;
  attenuation: string;
  roughness: number;
  transmission: number;
  thickness: number;
  edgeColor: string;
  swatchClass: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: 'vidros' | 'banho' | 'espelhos' | 'acrilicos' | 'obras' | 'acessorios';
  categoryLabel: string;
  shortDescription: string;
  description: string;
  specs: string[];
  applications: string[];
  leadTime: string;
  imageUrl?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  year: string;
  category: 'Residencial' | 'Banho' | 'Espelhos' | 'Comercial' | 'Indústria';
  material: string;
  thickness: string;
  summary: string;
  imageUrl: string;
  aspect: 'wide' | 'standard';
}

export const COMPANY = {
  brand: 'COVIDRO',
  legalName: 'M.M.& P. - Comércio e Transformação de Vidro, Lda',
  street: 'Zona Industrial do Tortosendo, Rua I, Lote 121',
  postal: '6200-823 Tortosendo',
  city: 'Covilhã, Portugal',
  phoneDisplay: '275 332 556',
  phoneHref: 'tel:+351275332556',
  whatsappHref: 'https://wa.me/351275332556?text=Ol%C3%A1%20COVIDRO%2C%20gostaria%20de%20pedir%20informa%C3%A7%C3%B5es%20ou%20or%C3%A7amento.',
  email: 'geral@covidro.pt',
  experienceYears: '20+',
  hours: [
    {days: 'Segunda a Sexta', time: '09:00 – 12:30 / 14:00 – 18:30'},
    {days: 'Sábado', time: '09:00 – 12:30 (mediante marcação)'},
    {days: 'Domingo e Feriados', time: 'Encerrado'},
  ],
  coordinates: {
    lat: 40.2367,
    lng: -7.5236,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Zona+Industrial+do+Tortosendo+Rua+I+Lote+121+6200-823+Tortosendo+Covilha',
  },
} as const;

export const GLASS_PRESETS: GlassPreset[] = [
  {
    id: 'extra-claro',
    label: 'Extra-Claro',
    spec: 'Baixo teor de ferro · 10 mm',
    color: '#eef6f8',
    attenuation: '#c5dfe4',
    roughness: 0.035,
    transmission: 0.94,
    thickness: 1.15,
    edgeColor: '#7cb5b8',
    swatchClass: 'from-white via-sky-50 to-teal-100/80',
  },
  {
    id: 'verde-agua',
    label: 'Float Esverdeado',
    spec: 'Vidro plano polido · 10 mm',
    color: '#cde7e3',
    attenuation: '#6da8a1',
    roughness: 0.04,
    transmission: 0.9,
    thickness: 1.4,
    edgeColor: '#4e8f8a',
    swatchClass: 'from-teal-50 via-teal-200/80 to-teal-500/70',
  },
  {
    id: 'fosco',
    label: 'Fosco Satinato',
    spec: 'Ácido acetinado · 8 mm',
    color: '#e6edf2',
    attenuation: '#bfd0dc',
    roughness: 0.36,
    transmission: 0.72,
    thickness: 1.3,
    edgeColor: '#8aa5b4',
    swatchClass: 'from-white via-slate-100 to-slate-300/80',
  },
  {
    id: 'azul-profundo',
    label: 'Azul Glacial',
    spec: 'Controlo solar · 12 mm',
    color: '#b8d4e8',
    attenuation: '#4b7fa8',
    roughness: 0.05,
    transmission: 0.86,
    thickness: 1.45,
    edgeColor: '#3f769c',
    swatchClass: 'from-sky-100 via-sky-300/80 to-slate-600/80',
  },
];

export const ASSETS = {
  logo: '/assets/aistudio/1798607938173_7f6fe9a6.png',
  showerBox: '/src/assets/images/portfolio_shower_box_1798555964054.jpg',
  staircaseRailing: '/src/assets/images/portfolio_staircase_railing_1798555964953.jpg',
  ledMirror: '/src/assets/images/portfolio_led_mirror_1798555965713.jpg',
  facadeGlass: '/src/assets/images/portfolio_facade_glass_1798555965010.jpg',
  workshopCraft: '/src/assets/images/workshop_glass_craft_1798555966614.jpg',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'vidro-plano',
    index: '01',
    title: 'Vidro Plano & Transformação',
    category: 'vidros',
    categoryLabel: 'Transformação',
    shortDescription:
      'Corte, biselagem, arestamento polido, furação CNC e laminação de vidro float, extra-claro, temperado e acústico.',
    description:
      'Transformamos chapas de vidro plano com rigor dimensional milimétrico para arquitetura, mobiliário e indústria. Executamos corte reto e moldado, furos, entalhes para ferragens, polimento e biselagem de arestas.',
    specs: ['Espessuras de 3 mm a 19 mm', 'Vidro extra-claro, fosco, bronze e fumado', 'Laminado de segurança 33.1 a 1010.4'],
    applications: ['Guardas de escada e varanda', 'Tampos de mesa e secretárias', 'Portas e divisórias interiores'],
    leadTime: '3 a 7 dias úteis',
    imageUrl: ASSETS.workshopCraft,
  },
  {
    id: 'box-duche',
    index: '02',
    title: 'Box de Duche por Medida',
    category: 'banho',
    categoryLabel: 'Casa de Banho',
    shortDescription:
      'Resguardos fixos, portas de correr ou abrir em vidro temperado de segurança com ferragens minimalistas em inox.',
    description:
      'Projetamos e instalamos box de duche integralmente à medida do seu espaço, sem perfis pesados e com vedantes discretos. Possibilidade de tratamento anti-calcário e escolha de ferragens em cromado, inox escovado ou preto mate.',
    specs: ['Vidro temperado 6 mm, 8 mm ou 10 mm', 'Opções transparente, fosco ou serigrafado', 'Tratamento hidrofóbico opcional'],
    applications: ['Walk-in e bases ao nível do pavimento', 'Nichos, cantos e banheiras', 'Reabilitação residencial e hotelaria'],
    leadTime: '7 a 12 dias úteis',
    imageUrl: ASSETS.showerBox,
  },
  {
    id: 'espelhos',
    index: '03',
    title: 'Espelhos & Iluminação Integrada',
    category: 'espelhos',
    categoryLabel: 'Espelhos',
    shortDescription:
      'Espelhos de prata sem cobre cortados por medida, com bisel, cantos arredondados, iluminação LED e desembaçador.',
    description:
      'Produzimos espelhos de elevada fidelidade ótica e resistência à humidade para casas de banho, closets, ginásios e espaços comerciais, com recorte exato para tomadas e apliques.',
    specs: ['Espessuras 4 mm, 5 mm e 6 mm', 'Tonalidades prata, bronze e cinza', 'Bisel periférico até 35 mm e fita LED'],
    applications: ['Casas de banho e suites', 'Frentes de parede para ginásios e lojas', 'Closets e halls de entrada'],
    leadTime: '3 a 8 dias úteis',
    imageUrl: ASSETS.ledMirror,
  },
  {
    id: 'colocacao-obras',
    index: '04',
    title: 'Colocação & Soluções de Obra',
    category: 'obras',
    categoryLabel: 'Construção',
    shortDescription:
      'Levantamento técnico em obra, fornecimento e montagem certificada de montras, guardas, divisórias e vidros duplos.',
    description:
      'Equipas técnicas próprias asseguram medição a laser, transporte seguro e montagem cuidada em habitações, comércio e empreitadas de construção civil na região da Covilhã e Beira Interior.',
    specs: ['Medição rigorosa no local', 'Vidro duplo térmico e controlo solar', 'Substituição rápida de vidros partidos'],
    applications: ['Montras comerciais e escritórios', 'Divisórias acústicas em vidro', 'Reparações e remodelações'],
    leadTime: 'Mediante avaliação em obra',
    imageUrl: ASSETS.facadeGlass,
  },
  {
    id: 'acrilicos',
    index: '05',
    title: 'Acrílicos & Policarbonatos',
    category: 'acrilicos',
    categoryLabel: 'Acrílicos',
    shortDescription:
      'Corte à medida e acabamento de chapas acrílicas transparentes, opalinas e policarbonato compacto ou alveolar.',
    description:
      'Alternativa leve e altamente resistente ao impacto para coberturas translúcidas, proteções técnicas, expositores comerciais e sinalética interior.',
    specs: ['Espessuras de 2 mm a 20 mm', 'Acabamentos cristal, opalino e cores', 'Proteção UV para aplicação exterior'],
    applications: ['Coberturas e pérgolas leves', 'Proteções industriais e de balcão', 'Expositores e peças técnicas'],
    leadTime: '2 a 5 dias úteis',
  },
  {
    id: 'acessorios-molduras',
    index: '06',
    title: 'Acessórios & Molduras',
    category: 'acessorios',
    categoryLabel: 'Complementos',
    shortDescription:
      'Ferragens em aço inox, prateleiras em vidro, revestimentos de cozinha, acessórios de banho e emolduramento.',
    description:
      'Completamos cada projeto com acessórios de durabilidade comprovada para casa de banho e cozinha, backsplashes em vidro lacado e molduras à medida para obras de arte e espelhos.',
    specs: ['Ferragens e puxadores em inox 304/316', 'Vidro lacado termo-resistente para cozinha', 'Molduras clássicas e contemporâneas'],
    applications: ['Revestimento entre bancada e armários', 'Prateleiras e suportes flutuantes', 'Emolduramento personalizado'],
    leadTime: '2 a 6 dias úteis',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'suite-serra',
    title: 'Resguardo Walk-In em Vidro Extra-Claro',
    location: 'Covilhã',
    year: '2025',
    category: 'Banho',
    material: 'Vidro temperado extra-claro',
    thickness: '10 mm',
    summary:
      'Box de duche sem caixilharia com fixação discreta em aço inox escovado e porta de batente alinhada a revestimento em pedra natural.',
    imageUrl: ASSETS.showerBox,
    aspect: 'standard',
  },
  {
    id: 'escada-quinta',
    title: 'Guarda Estrutural de Escada Flutuante',
    location: 'Tortosendo',
    year: '2025',
    category: 'Residencial',
    material: 'Vidro laminado temperado',
    thickness: '88.4 mm',
    summary:
      'Painéis de guarda de escada em vidro laminado de aresta polida, fixos por botões em inox com acabamento acetinado.',
    imageUrl: ASSETS.staircaseRailing,
    aspect: 'standard',
  },
  {
    id: 'espelho-biselado',
    title: 'Espelho Biselado com Luz Perimetral',
    location: 'Fundão',
    year: '2024',
    category: 'Espelhos',
    material: 'Espelho prata sem cobre',
    thickness: '5 mm',
    summary:
      'Espelho de grande formato com bisel de 25 mm, iluminação LED neutra oculta e prateleira flutuante em vidro ligeiramente esverdeado.',
    imageUrl: ASSETS.ledMirror,
    aspect: 'standard',
  },
  {
    id: 'fachada-comercial',
    title: 'Envidraçado de Fachada Comercial',
    location: 'Covilhã',
    year: '2024',
    category: 'Comercial',
    material: 'Vidro duplo de controlo solar',
    thickness: '6+16+44.2',
    summary:
      'Substituição e colocação de envidraçados de grande vão para maximizar entrada de luz natural mantendo elevado isolamento térmico.',
    imageUrl: ASSETS.facadeGlass,
    aspect: 'wide',
  },
  {
    id: 'unidade-transformacao',
    title: 'Linha de Corte e Transformação de Chapa',
    location: 'Zona Industrial do Tortosendo',
    year: '2025',
    category: 'Indústria',
    material: 'Float, extra-claro e laminado',
    thickness: '4 – 19 mm',
    summary:
      'Preparação e acondicionamento de lotes de vidro plano cortados por medida para empreitadas residenciais e industriais na Beira Interior.',
    imageUrl: ASSETS.workshopCraft,
    aspect: 'wide',
  },
];

export const VALUES = [
  {
    index: '01',
    title: 'Rigor Dimensional',
    body: 'Cada corte, furo e bisel é executado com tolerâncias rigorosas para assegurar um encaixe exato no momento da montagem em obra.',
  },
  {
    index: '02',
    title: 'Segurança e Conformidade',
    body: 'Trabalhamos exclusivamente com vidros temperados, laminados e duplos adequados às exigências de segurança e desempenho térmico.',
  },
  {
    index: '03',
    title: 'Acompanhamento Próximo',
    body: 'Da escolha do acabamento técnico à medição final e colocação, respondemos de forma direta a particulares, arquitetos e construtores.',
  },
  {
    index: '04',
    title: 'Mais de 20 Anos no Tortosendo',
    body: 'A estabilidade e reputação local da M.M.& P. resultam de décadas de fornecimento fiável e serviço pós-venda responsável.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consulta e Aconselhamento',
    text: 'Indique-nos o tipo de solução, medidas aproximadas ou envie fotografias do espaço.',
  },
  {
    step: '02',
    title: 'Medição Técnica no Local',
    text: 'Quando aplicável, deslocamo-nos à obra para validar esquadrias, fixações e acessos.',
  },
  {
    step: '03',
    title: 'Transformação por Medida',
    text: 'Corte, acabamento de arestas, têmpera ou laminação com controlo visual antes de expedição.',
  },
  {
    step: '04',
    title: 'Entrega e Colocação',
    text: 'Instalação limpa e segura por equipa própria, com verificação de vedação e alinhamento.',
  },
];

export const QUOTE_CATEGORIES = [
  'Box de Duche por Medida',
  'Vidro Plano / Corte por Medida',
  'Espelho Simples ou LED',
  'Guardas de Escada / Varanda',
  'Montra / Envidraçado / Divisória',
  'Acrílico / Policarbonato',
  'Revestimento de Cozinha',
  'Substituição / Reparação',
];

export const QUOTE_FINISHES = [
  'Transparente Float',
  'Extra-Claro (Baixo Ferro)',
  'Fosco Satinato',
  'Fumado / Bronze',
  'Espelho Prata',
  'Ainda não tenho certeza',
];
