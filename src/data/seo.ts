import { useEffect } from 'react';
import { FLAGSHIP_MODELS, Product } from './products';
import { CONTACT_INFO, FAQ_ITEMS, SITE_ASSETS, SITE_URL } from './siteConfig';

export interface PageSeoMeta {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
  ogType: 'website' | 'product';
  ogImage: string;
  ogImageAlt: string;
  jsonLd: Record<string, unknown>;
}

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'Enceradeira Schueller',
    alternateName: ['Enceradeiras Schueller', 'Schueller Industrial'],
    description:
      'Equipamentos profissionais de limpeza: comercialização de enceradeiras industriais Schueller (S-300, S-350, S-410 e S-510), discos, produtos químicos, peças e acessórios para clientes em todos os estados do Brasil, com localização física na Barra da Tijuca, Rio de Janeiro.',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}${SITE_ASSETS.logo}`,
    telephone: CONTACT_INFO.phoneE164,
    email: CONTACT_INFO.commercialEmail,
    areaServed: {
      '@type': 'Country',
      name: 'Brasil',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_INFO.phoneE164,
      contactType: 'sales',
      areaServed: 'BR',
      availableLanguage: ['Portuguese'],
    },
  };
}

function buildLocalBusinessSchema() {
  return {
    '@type': 'LocalBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: 'Enceradeira Schueller',
    alternateName: 'Enceradeiras Schueller',
    description:
      'A Enceradeira Schueller atua no segmento de equipamentos profissionais de limpeza, com atendimento na Barra da Tijuca, Rio de Janeiro, e vendas para todo o Brasil. Comercializamos enceradeiras industriais S-300, S-350, S-410 e S-510, discos, produtos químicos, peças e acessórios, além de serviços de manutenção, reforma e recondicionamento.',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${SITE_ASSETS.heroPrimary}`,
    logo: `${SITE_URL}${SITE_ASSETS.logo}`,
    telephone: CONTACT_INFO.phoneE164,
    email: CONTACT_INFO.commercialEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT_INFO.addressLine1,
      addressLocality: 'Rio de Janeiro',
      addressRegion: 'RJ',
      postalCode: '22621-200',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CONTACT_INFO.geo.latitude,
      longitude: CONTACT_INFO.geo.longitude,
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Barra da Tijuca, Rio de Janeiro - RJ',
      },
      {
        '@type': 'City',
        name: 'Rio de Janeiro',
      },
    ],
    parentOrganization: {
      '@id': ORGANIZATION_ID,
    },
  };
}

export function getHomeSeoMeta(): PageSeoMeta {
  const canonical = `${SITE_URL}/`;
  const title =
    'Enceradeira Industrial Schueller | Vendas para Todo o Brasil e Barra da Tijuca, RJ';
  const description =
    'Enceradeiras industriais e profissionais Schueller (S-300, S-350, S-410 e S-510) para limpeza de pisos, discos, peças e acessórios com vendas para todo o Brasil. Referência na Barra da Tijuca, Rio de Janeiro.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      buildLocalBusinessSchema(),
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: canonical,
        name: 'Enceradeira Schueller',
        alternateName: 'Enceradeiras Schueller',
        inLanguage: 'pt-BR',
        publisher: {
          '@id': ORGANIZATION_ID,
        },
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: 'pt-BR',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
        about: {
          '@id': LOCAL_BUSINESS_ID,
        },
      },
      {
        '@type': 'ItemList',
        name: 'Linha de Enceradeiras Industriais Schueller',
        itemListElement: FLAGSHIP_MODELS.map((model, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: model.name,
          url: `${SITE_URL}/produtos/${model.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return {
    title,
    description,
    canonical,
    ogType: 'website',
    ogImage: `${SITE_URL}${SITE_ASSETS.heroPrimary}`,
    ogImageAlt: 'Enceradeira Industrial Schueller com escova e disco profissional',
    jsonLd,
  };
}

export function getProductSeoMeta(product: Product): PageSeoMeta {
  const slug = product.slug || product.id;
  const canonical = `${SITE_URL}/produtos/${slug}`;
  const title =
    product.seoTitle || `${product.name} | Enceradeiras Industriais Schueller — RJ`;
  const description =
    product.seoDescription ||
    `${product.name}: ${product.description} Consulte especificações técnicas e atendimento na Barra da Tijuca, Rio de Janeiro.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: 'pt-BR',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Catálogo',
            item: `${SITE_URL}/#loja`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.name,
            item: canonical,
          },
        ],
      },
      {
        '@type': 'Product',
        name: product.name,
        description: product.seoDescription || product.description,
        sku: product.modelCode || product.id.toUpperCase(),
        model: product.modelCode || product.name,
        category: 'Enceradeiras Industriais',
        image: [`${SITE_URL}${product.imageUrl}`],
        url: canonical,
        brand: {
          '@type': 'Brand',
          name: 'Schueller',
        },
        manufacturer: {
          '@id': ORGANIZATION_ID,
        },
        additionalProperty: product.specs.map((spec) => ({
          '@type': 'PropertyValue',
          name: 'Especificação Técnica',
          value: spec,
        })),
      },
    ],
  };

  return {
    title,
    description,
    canonical,
    ogType: 'product',
    ogImage: `${SITE_URL}${product.imageUrl}`,
    ogImageAlt: product.imageAlt,
    jsonLd,
  };
}

export function getGoogleRedirectSeoMeta(): PageSeoMeta {
  const canonical = `${SITE_URL}/google`;
  const title = 'Redirecionando para o WhatsApp | Enceradeiras Schueller';
  const description =
    'Atendimento comercial via WhatsApp da Enceradeiras Schueller para clientes vindos do Google Meu Negócio.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: 'pt-BR',
        isPartOf: {
          '@id': WEBSITE_ID,
        },
      },
    ],
  };

  return {
    title,
    description,
    canonical,
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogImage: `${SITE_URL}${SITE_ASSETS.heroPrimary}`,
    ogImageAlt: 'Enceradeira Industrial Schueller com escova e disco profissional',
    jsonLd,
  };
}

function setMetaTag(selector: string, attrName: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageSeo(meta: PageSeoMeta) {
  useEffect(() => {
    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots || DEFAULT_ROBOTS);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.canonical);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', meta.ogImage);
    setMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', meta.ogImageAlt);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', meta.ogImage);

    let canonicalTag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', meta.canonical);

    const scriptId = 'schueller-seo-jsonld';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(meta.jsonLd);
  }, [meta]);
}
