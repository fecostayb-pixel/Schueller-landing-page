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
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildProductWhatsAppUrl(productName: string, price?: number): string {
  const formattedPrice = price?.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
  });
  const message = `Olá, gostaria de comprar o produto: ${productName} (R$ ${formattedPrice})`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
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
  addressLine1: 'Rua Igualdade, 126 - Comendador soares',
  addressLine2: 'Nova Iguaçu - RJ, 26275-320',
  commercialEmail: 'comercial@enceradeiraschueller.com.br',
  supportEmail: 'contato@schueller.com.br',
  phoneDisplay: WHATSAPP_DISPLAY,
  whatsappUrl: WHATSAPP_URL,
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12345!2d-43.4883!3d-22.7663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zUnVhIElndWFsZGFkZSwgMTI2IC0gQ29tZW5kYWRvciBTb2FyZXMsIE5vdmEgSWd1YcOndSAtIFJKLCAyNjI3NS0zMjA!5e0!3m2!1spt-BR!2sbr!4v1707684000000',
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
