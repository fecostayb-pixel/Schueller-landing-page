export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TimelineItem {
  year: string;
  event: string;
}

export const SITE_ASSETS = {
  logo: './images/logo.png',
  heroPrimary: './images/shculler.webp',
  heroFallback: './images/hero-bg.jpg',
  recondInitial: './images/recond-initial.jpg',
  recondReview: './images/recond-review.jpg',
  recondFinal: './images/recond-final.jpg',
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

export const CONTACT_INFO = {
  addressLine1: 'Av. Olegário Maciel, 531 - Barra da Tijuca',
  addressLine2: 'Rio de Janeiro - RJ, 23595-330',
  fullAddress: 'Av. Olegário Maciel, 531 - Barra da Tijuca, Rio de Janeiro - RJ, 23595-330',
  commercialEmail: 'comercial@enceradeiraschueller.com.br',
  supportEmail: 'contato@schueller.com.br',
  phoneDisplay: WHATSAPP_DISPLAY,
  whatsappUrl: WHATSAPP_URL,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Oleg%C3%A1rio+Maciel%2C+531+-+Barra+da+Tijuca%2C+Rio+de+Janeiro+-+RJ%2C+23595-330',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.9!2d-43.3049131!3d-23.0090697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zQXYuIE9sZWfDoXJpbyBNYWNpZWwsIDUzMSAtIEJhcnJhIGRhIFRpanVjYSwgUmlvIGRlIEphbmVpcm8gLSBSSiwgMjM1OTUtMzMw!5e0!3m2!1spt-BR!2sbr!4v1707684000000',
} as const;

export const FOOTER_MENU_LINKS: NavLinkItem[] = [
  { label: 'Início', href: '#home' },
  { label: 'Catálogo', href: '#loja' },
  { label: 'Serviços', href: '#recondicionamento' },
  { label: 'Contato', href: '#contato' },
];

export const FOOTER_LINE_LINKS: NavLinkItem[] = [
  { label: 'Equipamentos', href: '#loja' },
  { label: 'Produtos Químicos', href: '#quimicos' },
  { label: 'Peças Originais', href: '#loja' },
];
