export interface Product {
  id: string;
  slug?: string;
  modelCode?: string;
  name: string;
  category: string;
  description: string;
  specs: string[];
  imageUrl: string;
  imageAlt: string;
  price?: number;
  seoTitle?: string;
  seoDescription?: string;
  idealFor?: string[];
  highlights?: string[];
  compatibleAccessoryIds?: string[];
}

export const CATEGORY_SORT_ORDER = [
  'enceradeira',
  'discos',
  'peças',
  'limpeza',
  'quimicos',
];

export const PRODUCTS: Product[] = [
  {
    id: 's300',
    slug: 's-300',
    modelCode: 'S-300',
    name: 'Schueller Industrial S-300',
    category: 'enceradeiras',
    description: 'Compacta e potente. Ideal para áreas menores e corredores.',
    specs: ['Motor 0.5 HP', '195 RPM', 'Cabo 15m', '18 meses garantia'],
    imageUrl: '/images/enceradeira-industrial-schueller-hero.jpg',
    imageAlt: 'Enceradeira Industrial Schueller S-300 com motor 0.5 HP e 195 RPM',
    seoTitle: 'Enceradeira Industrial Schueller S-300 (0.5 HP) | Vendas para Todo o Brasil',
    seoDescription:
      'Enceradeira industrial e profissional Schueller S-300 (0.5 HP, 195 RPM, cabo 15m) para limpeza de pisos em corredores e áreas menores. Comercializada para todo o Brasil com referência na Barra da Tijuca, RJ.',
    idealFor: [
      'Corredores e áreas de circulação estreitas',
      'Condomínios residenciais e comerciais',
      'Clínicas, escritórios e espaços menores que exigem acabamento profissional',
    ],
    highlights: [
      'Estrutura compacta com fácil manobra em espaços reduzidos',
      'Motor industrial de 0.5 HP com rotação padrão de 195 RPM',
      'Cabo elétrico de 15 metros para maior alcance operacional',
      '18 meses de garantia direta com disponibilidade de peças originais',
    ],
    compatibleAccessoryIds: ['d-preto', 'd-verde', 'd-porco', 'q-limpador', 'p-pinhao'],
  },
  {
    id: 's350',
    slug: 's-350',
    modelCode: 'S-350',
    name: 'Schueller Industrial S-350',
    category: 'enceradeiras',
    description: 'O equilíbrio perfeito entre tamanho e produção industrial.',
    specs: ['Motor 0.75 HP', '195 RPM', 'Corpo em alumínio', '18 meses garantia'],
    imageUrl: '/images/enceradeira-industrial-schueller-hero.jpg',
    imageAlt: 'Enceradeira Industrial Schueller S-350 com motor 0.75 HP e corpo em alumínio',
    seoTitle: 'Enceradeira Industrial Schueller S-350 (0.75 HP) | Vendas para Todo o Brasil',
    seoDescription:
      'Enceradeira profissional Schueller S-350 (0.75 HP, 195 RPM, corpo em alumínio) para limpeza e conservação de pisos. Vendas para clientes em todo o Brasil com atendimento na Barra da Tijuca, RJ.',
    idealFor: [
      'Condomínios de médio porte e áreas comuns',
      'Empresas de limpeza profissional e conservação predial',
      'Comércios, escolas e clínicas com rotina diária de tratamento de pisos',
    ],
    highlights: [
      'Equilíbrio ideal entre agilidade de manobra e produtividade industrial',
      'Motor de 0.75 HP operando em 195 RPM para lavagem, remoção e lustro',
      'Corpo em alumínio resistente à oxidação e projetado para longa vida útil',
      '18 meses de garantia e suporte técnico com peças originais Schueller',
    ],
    compatibleAccessoryIds: ['d-preto', 'd-verde', 'd-porco', 'q-cera', 'p-pinhao'],
  },
  {
    id: 's410',
    slug: 's-410',
    modelCode: 'S-410',
    name: 'Schueller Industrial S-410',
    category: 'enceradeiras',
    description: 'Nossa campeã de vendas. Alta performance para grandes áreas.',
    specs: ['Motor 1.0 HP', '195 RPM', 'Sistema triplo de engrenagens', 'Garantia total'],
    imageUrl: '/images/enceradeira-industrial-schueller-hero.jpg',
    imageAlt: 'Enceradeira Industrial Schueller S-410 com motor 1.0 HP e sistema triplo de engrenagens',
    seoTitle: 'Enceradeira Industrial Schueller S-410 (1.0 HP) | Vendas para Todo o Brasil',
    seoDescription:
      'Enceradeira industrial Schueller S-410 (1.0 HP, 195 RPM, sistema triplo de engrenagens) para grandes áreas e pisos profissionais. Comercializada para todo o Brasil com referência na Barra da Tijuca, RJ.',
    idealFor: [
      'Grandes condomínios, shoppings e salões corporativos',
      'Hospitais e ambientes que exigem alto padrão de higienização de pisos',
      'Empresas de facilities e limpeza técnica de alta demanda',
    ],
    highlights: [
      'Modelo campeão de vendas da linha industrial Schueller',
      'Motor robusto de 1.0 HP a 195 RPM com alto torque operacional',
      'Sistema triplo de engrenagens projetado para máxima durabilidade mecânica',
      'Garantia total com linha completa de discos, químicos e peças originais',
    ],
    compatibleAccessoryIds: ['d-preto', 'd-verde', 'd-porco', 'q-cera', 'q-removedor', 'p-pinhao'],
  },
  {
    id: 's510',
    slug: 's-510',
    modelCode: 'S-510',
    name: 'Schueller Industrial S-510',
    category: 'enceradeiras',
    description: 'Máxima produtividade. Projetada para operação contínua.',
    specs: ['Motor 1.5 HP', '195 RPM', 'Diâmetro estendido', 'Industrial Pesada'],
    imageUrl: '/images/enceradeira-industrial-schueller-hero.jpg',
    imageAlt: 'Enceradeira Industrial Pesada Schueller S-510 com motor 1.5 HP e diâmetro estendido',
    seoTitle: 'Enceradeira Industrial Schueller S-510 (1.5 HP) | Vendas para Todo o Brasil',
    seoDescription:
      'Enceradeira industrial pesada Schueller S-510 (1.5 HP, 195 RPM, diâmetro estendido) para operação contínua e limpeza de grandes pisos. Comercializada para todo o Brasil com referência na Barra da Tijuca, RJ.',
    idealFor: [
      'Galpões, indústrias e pisos amplos de uso contínuo',
      'Hospitais, centros logísticos e grandes empreendimentos comerciais',
      'Equipes profissionais que exigem máximo rendimento por hora trabalhada',
    ],
    highlights: [
      'Categoria industrial pesada projetada para operação contínua',
      'Motor de 1.5 HP com rotação de 195 RPM para serviços pesados de limpeza e polimento',
      'Diâmetro estendido que reduz o tempo de cobertura em grandes áreas',
      'Assistência técnica, recondicionamento e peças originais de fábrica',
    ],
    compatibleAccessoryIds: ['d-preto', 'd-verde', 'd-porco', 'q-removedor', 'q-cera', 'p-pinhao'],
  },
  {
    id: 'd-preto',
    name: 'Disco Removedor (Preto)',
    category: 'discos',
    description: 'Remoção total de ceras antigas e seladores.',
    specs: ['Abrasivo pesado', 'Uso molhado', 'Alta durabilidade'],
    imageUrl: '/images/disco-removedor-preto-enceradeira.jpg',
    imageAlt: 'Disco Removedor Preto para enceradeira industrial Schueller',
  },
  {
    id: 'd-verde',
    name: 'Disco Limpador (Verde)',
    category: 'discos',
    description: 'Limpeza profunda e preparação para nova camada de cera.',
    specs: ['Abrasão média', 'Ideal para pisos de pedra', 'Fácil reposição'],
    imageUrl: '/images/disco-limpador-verde-enceradeira.jpg',
    imageAlt: 'Disco Limpador Verde para limpeza profunda com enceradeira industrial',
  },
  {
    id: 'd-porco',
    name: 'Disco Pelo de Porco',
    category: 'discos',
    description: 'O segredo do brilho espelhado em mármores e granitos.',
    specs: ['Fibras naturais', 'Lustro a seco', 'Padrão Profissional'],
    imageUrl: '/images/disco-pelo-de-porco-enceradeira.jpg',
    imageAlt: 'Disco Pelo de Porco de fibras naturais para lustro em mármores e granitos',
  },
  {
    id: 'q-limpador',
    name: 'Limpador Premium Schueller',
    category: 'quimicos',
    description: 'Detergente neutro concentrado para manutenção diária.',
    specs: ['Não agride a cera', 'Rendimento 1:100', 'Fragrância exclusiva'],
    imageUrl: '/images/limpador-premium-schueller.jpg',
    imageAlt: 'Limpador Premium Schueller detergente neutro concentrado para pisos',
  },
  {
    id: 'q-cera',
    name: 'Cera Acrílica High Gloss',
    category: 'quimicos',
    description: 'Proteção e brilho intenso para todos os tipos de piso.',
    specs: ['Bases acrílicas', 'Padrão antiderrapante', 'Secagem rápida'],
    imageUrl: '/images/cera-acrilica-high-gloss-schueller.jpg',
    imageAlt: 'Cera Acrílica High Gloss antiderrapante para tratamento profissional de pisos',
  },
  {
    id: 'q-removedor',
    name: 'Removedor de Ceras Ultra',
    category: 'quimicos',
    description: 'Ação rápida para limpeza pesada de pisos encardidos.',
    specs: ['Baixo odor', 'Base água', 'Ação em 5 minutos'],
    imageUrl: '/images/removedor-ceras-ultra-schueller.jpg',
    imageAlt: 'Removedor de Ceras Ultra base água para limpeza pesada de pisos',
  },
  {
    id: 'p-pinhao',
    name: 'Pinhão Original (14 dentes)',
    category: 'pecas',
    description: 'Engrenagem principal em aço temperado.',
    specs: ['Alta resistência', 'Encaixe padrão Schueller'],
    imageUrl: '/images/pinhao-original-14-dentes-schueller.jpg',
    imageAlt: 'Pinhão Original de 14 dentes em aço temperado para enceradeira Schueller',
  },
];

export const FLAGSHIP_MODELS = PRODUCTS.filter(
  (product): product is Product & { slug: string; modelCode: string } =>
    product.category === 'enceradeiras' && Boolean(product.slug && product.modelCode)
);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug.toLowerCase());
}
