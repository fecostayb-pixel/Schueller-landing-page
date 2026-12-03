export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  specs: string[];
  imageUrl: string;
  price: number;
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
    name: 'Schueller Industrial S-300',
    category: 'enceradeiras',
    description: 'Compacta e potente. Ideal para áreas menores e corredores.',
    specs: ['Motor 0.5 HP', '195 RPM', 'Cabo 15m', '18 meses garantia'],
    imageUrl: './images/hero-bg.jpg',
    price: 2978,
  },
  {
    id: 's350',
    name: 'Schueller Industrial S-350',
    category: 'enceradeiras',
    description: 'O equilíbrio perfeito entre tamanho e produção industrial.',
    specs: ['Motor 0.75 HP', '195 RPM', 'Corpo em alumínio', '18 meses garantia'],
    imageUrl: './images/hero-bg.jpg',
    price: 3150,
  },
  {
    id: 's410',
    name: 'Schueller Industrial S-410',
    category: 'enceradeiras',
    description: 'Nossa campeã de vendas. Alta performance para grandes áreas.',
    specs: ['Motor 1.0 HP', '195 RPM', 'Sistema triplo de engrenagens', 'Garantia total'],
    imageUrl: './images/hero-bg.jpg',
    price: 3450,
  },
  {
    id: 's510',
    name: 'Schueller Industrial S-510',
    category: 'enceradeiras',
    description: 'Máxima produtividade. Projetada para operação contínua.',
    specs: ['Motor 1.5 HP', '195 RPM', 'Diâmetro estendido', 'Industrial Pesada'],
    imageUrl: './images/hero-bg.jpg',
    price: 3580,
  },
  {
    id: 'd-preto',
    name: 'Disco Removedor (Preto)',
    category: 'discos',
    description: 'Remoção total de ceras antigas e seladores.',
    specs: ['Abrasivo pesado', 'Uso molhado', 'Alta durabilidade'],
    imageUrl: './images/picsum-blackdisc.jpg',
    price: 85,
  },
  {
    id: 'd-verde',
    name: 'Disco Limpador (Verde)',
    category: 'discos',
    description: 'Limpeza profunda e preparação para nova camada de cera.',
    specs: ['Abrasão média', 'Ideal para pisos de pedra', 'Fácil reposição'],
    imageUrl: './images/picsum-greendisc.jpg',
    price: 82,
  },
  {
    id: 'd-porco',
    name: 'Disco Pelo de Porco',
    category: 'discos',
    description: 'O segredo do brilho espelhado em mármores e granitos.',
    specs: ['Fibras naturais', 'Lustro a seco', 'Padrão Profissional'],
    imageUrl: './images/picsum-pigdisc.jpg',
    price: 125,
  },
  {
    id: 'q-limpador',
    name: 'Limpador Premium Schueller',
    category: 'quimicos',
    description: 'Detergente neutro concentrado para manutenção diária.',
    specs: ['Não agride a cera', 'Rendimento 1:100', 'Fragrância exclusiva'],
    imageUrl: './images/picsum-cleaner.jpg',
    price: 65,
  },
  {
    id: 'q-cera',
    name: 'Cera Acrílica High Gloss',
    category: 'quimicos',
    description: 'Proteção e brilho intenso para todos os tipos de piso.',
    specs: ['Bases acrílicas', 'Padrão antiderrapante', 'Secagem rápida'],
    imageUrl: './images/picsum-wax.jpg',
    price: 145,
  },
  {
    id: 'q-removedor',
    name: 'Removedor de Ceras Ultra',
    category: 'quimicos',
    description: 'Ação rápida para limpeza pesada de pisos encardidos.',
    specs: ['Baixo odor', 'Base água', 'Ação em 5 minutos'],
    imageUrl: './images/picsum-stripper.jpg',
    price: 95,
  },
  {
    id: 'p-pinhao',
    name: 'Pinhão Original (14 dentes)',
    category: 'pecas',
    description: 'Engrenagem principal em aço temperado.',
    specs: ['Alta resistência', 'Encaixe padrão Schueller'],
    imageUrl: './images/picsum-gear.jpg',
    price: 92,
  },
];
