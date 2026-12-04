export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TimelineItem {
  year: string;
  event: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_URL = 'https://schueller-landing-page-lgbi.vercel.app';

export const SITE_ASSETS = {
  logo: '/images/logo-enceradeiras-schueller.png',
  heroPrimary: '/images/enceradeira-industrial-schueller-hero.jpg',
  heroFallback: '/images/enceradeira-industrial-schueller-hero.jpg',
  recondInitial: '/images/recondicionamento-enceradeira-antes.jpg',
  recondReview: '/images/recondicionamento-enceradeira-revisao-tecnica.jpg',
  recondFinal: '/images/recondicionamento-enceradeira-padrao-schueller.jpg',
} as const;

export const WHATSAPP_NUMBER = '5521976506860';
export const WHATSAPP_DISPLAY = '(21) 97650-6860';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_SOURCE_LABEL = 'Origem: Site Schueller';
export const WHATSAPP_DEFAULT_MESSAGE =
  'Olá! Conheci a Schueller pelo site e gostaria de receber mais informações sobre os produtos e serviços.';

export function encodeWhatsAppMessage(message: string): string {
  return encodeURIComponent(message).replace(/!/g, '%21');
}

export function buildWhatsAppUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeWhatsAppMessage(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE);

export const WHATSAPP_CONFIG = {
  sourceLabel: WHATSAPP_SOURCE_LABEL,
  number: WHATSAPP_NUMBER,
  displayNumber: WHATSAPP_DISPLAY,
  defaultMessage: WHATSAPP_DEFAULT_MESSAGE,
  url: WHATSAPP_URL,
} as const;

export function buildProductWhatsAppMessage(productName: string, category?: string): string {
  if (category === 'enceradeiras') {
    const modelMatch = productName.match(/S-\d+/i);
    const modelLabel = modelMatch ? modelMatch[0].toUpperCase() : productName;
    return `Olá! Conheci a Schueller pelo site e gostaria de receber mais informações sobre a enceradeira ${modelLabel}.`;
  }
  return `Olá! Conheci a Schueller pelo site e gostaria de receber mais informações sobre o produto ${productName}.`;
}

export function buildProductWhatsAppUrl(productName: string, category?: string): string {
  return buildWhatsAppUrl(buildProductWhatsAppMessage(productName, category));
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Loja', href: '#loja' },
  { label: 'Químicos', href: '#quimicos' },
  { label: 'Recondicionamento', href: '#recondicionamento' },
  { label: 'História', href: '#historia' },
  { label: 'Contato', href: '#contato' },
];

export const RECONDITIONING_CHECKLIST: string[] = [
  'Revisão completa de engrenagens e rolamentos',
  'Troca integral de fiação elétrica (Normas ABNT)',
  'Raspagem industrial e remoção de oxidação',
  'Repintura eletrostática premium de alta resistência',
  'Teste de performance e balanceamento dinâmico',
];

export const HISTORY_TIMELINE: TimelineItem[] = [
  { year: '1966', event: 'Fundação pela família Schueler no Rio de Janeiro.' },
  { year: '1975', event: 'Parceria com engenheiros do ITA para otimização de motores.' },
  { year: '1988', event: 'Expansão da fábrica e adoção do corpo em alumínio injetado.' },
  { year: '2005', event: 'Certificação de qualidade alemã em processos industriais.' },
  { year: 'Hoje', event: 'Referência nacional em enceradeiras de alta performance.' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quem é a Enceradeiras Schueller?',
    answer:
      'Fundada em 1966 pela família Schueler no Rio de Janeiro, a Schueller é fabricante oficial de enceradeiras industriais de alta performance, desenvolvidas com base em tecnologia alemã, parceria de engenharia com profissionais do ITA e estrutura robusta em alumínio injetado.',
  },
  {
    question: 'Quais equipamentos e modelos de enceradeiras industriais são comercializados?',
    answer:
      'A linha oficial de enceradeiras industriais Schueller conta com quatro modelos principais de 195 RPM: Schueller Industrial S-300 (0.5 HP), S-350 (0.75 HP), S-410 (1.0 HP com sistema triplo de engrenagens) e S-510 (1.5 HP com diâmetro estendido para operação contínua).',
  },
  {
    question: 'Qual a diferença entre os modelos S-300, S-350, S-410 e S-510?',
    answer:
      'A S-300 (0.5 HP, cabo 15m) é compacta e ideal para corredores e áreas menores; a S-350 (0.75 HP) entrega equilíbrio entre porte e produtividade; a S-410 (1.0 HP) é a campeã de vendas para grandes áreas; e a S-510 (1.5 HP) oferece máxima produtividade para uso industrial pesado contínuo.',
  },
  {
    question: 'Quais acessórios e produtos químicos para tratamento de pisos estão disponíveis?',
    answer:
      'O catálogo inclui discos abrasivos e de lustro (Disco Removedor Preto, Disco Limpador Verde e Disco Pelo de Porco) e linha química profissional (Limpador Premium Schueller neutro 1:100, Cera Acrílica High Gloss antiderrapante e Removedor de Ceras Ultra base água).',
  },
  {
    question: 'A Schueller fornece peças originais de reposição?',
    answer:
      'Sim. Disponibilizamos peças originais de reposição com encaixe padrão de fábrica, como o Pinhão Original de 14 dentes em aço temperado, além de componentes revisados para manter a durabilidade dos equipamentos.',
  },
  {
    question: 'Vocês oferecem manutenção, reforma e recondicionamento de enceradeiras?',
    answer:
      'Sim. Realizamos recondicionamento e reforma completa de enceradeiras industriais de qualquer marca, incluindo revisão de engrenagens e rolamentos, troca integral de fiação elétrica nas normas ABNT, remoção de oxidação, repintura eletrostática e teste de balanceamento dinâmico.',
  },
  {
    question: 'Como solicitar atendimento ou orçamento na Barra da Tijuca e Rio de Janeiro?',
    answer:
      'O atendimento comercial é realizado diretamente pelo WhatsApp (21) 97650-6860 ou pelo e-mail comercial@enceradeiraschueller.com.br, com ponto de referência na Av. Olegário Maciel, 531 - Barra da Tijuca, Rio de Janeiro - RJ.',
  },
];

export const CONTACT_INFO = {
  addressLine1: 'Av. Olegário Maciel, 531 - Barra da Tijuca',
  addressLine2: 'Rio de Janeiro - RJ, 23595-330',
  fullAddress: 'Av. Olegário Maciel, 531 - Barra da Tijuca, Rio de Janeiro - RJ, 23595-330',
  commercialEmail: 'comercial@enceradeiraschueller.com.br',
  supportEmail: 'contato@schueller.com.br',
  phoneDisplay: WHATSAPP_DISPLAY,
  phoneE164: '+55-21-97650-6860',
  whatsappUrl: WHATSAPP_URL,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Oleg%C3%A1rio+Maciel%2C+531+-+Barra+da+Tijuca%2C+Rio+de+Janeiro+-+RJ%2C+23595-330',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.9!2d-43.3049131!3d-23.0090697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zQXYuIE9sZWfDoXJpbyBNYWNpZWwsIDUzMSAtIEJhcnJhIGRhIFRpanVjYSwgUmlvIGRlIEphbmVpcm8gLSBSSiwgMjM1OTUtMzMw!5e0!3m2!1spt-BR!2sbr!4v1707684000000',
  geo: {
    latitude: -23.0090697,
    longitude: -43.3049131,
  },
} as const;

export const FOOTER_MENU_LINKS: NavLinkItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Catálogo', href: '#loja' },
  { label: 'Serviços', href: '#recondicionamento' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
];

export const FOOTER_LINE_LINKS: NavLinkItem[] = [
  { label: 'Equipamentos', href: '#loja' },
  { label: 'Produtos Químicos', href: '#quimicos' },
  { label: 'Peças Originais', href: '#loja' },
];
