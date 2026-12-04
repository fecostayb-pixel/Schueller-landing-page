import React, { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageSquare, Wrench } from 'lucide-react';
import { FLAGSHIP_MODELS, getProductBySlug, PRODUCTS } from '../data/products';
import { getProductSeoMeta, usePageSeo } from '../data/seo';
import { buildProductWhatsAppUrl, CONTACT_INFO, WHATSAPP_URL } from '../data/siteConfig';
import {
  trackProductClick,
  trackProductConsultClick,
  trackQuoteRequestClick,
} from '../utils/analytics';

export const ProductPage: React.FC = () => {
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);

  const seoMeta = useMemo(
    () => (product ? getProductSeoMeta(product) : null),
    [product]
  );

  if (!product || !seoMeta) {
    return <Navigate to="/" replace />;
  }

  return <ProductPageContent product={product} seoMeta={seoMeta} />;
};

interface ProductPageContentProps {
  product: NonNullable<ReturnType<typeof getProductBySlug>>;
  seoMeta: ReturnType<typeof getProductSeoMeta>;
}

const ProductPageContent: React.FC<ProductPageContentProps> = ({ product, seoMeta }) => {
  usePageSeo(seoMeta);

  const whatsappUrl = buildProductWhatsAppUrl(product.name, product.category);
  const relatedModels = FLAGSHIP_MODELS.filter((m) => m.id !== product.id);
  const compatibleAccessories = PRODUCTS.filter((p) =>
    product.compatibleAccessoryIds?.includes(p.id)
  );

  return (
    <main className="bg-white text-zinc-900">
      {/* Breadcrumb & Hero Product Summary */}
      <section className="bg-zinc-950 text-white pt-28 md:pt-36 pb-16 px-6 border-b border-zinc-800">
        <div className="container mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-industrial uppercase tracking-widest text-zinc-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link to="/#loja" className="hover:text-white transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>/</li>
              <li className="text-red-500">{product.name}</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-xl p-6 md:p-10 flex items-center justify-center border-2 border-zinc-800 relative">
              <img
                src={product.imageUrl}
                alt={product.imageAlt}
                width={1024}
                height={571}
                fetchPriority="high"
                decoding="sync"
                className="w-full h-auto max-h-[380px] object-contain"
              />
              <span className="absolute top-4 right-4 bg-red-700 text-white px-3 py-1 text-[10px] font-industrial rounded-full shadow-lg">
                OFICIAL SCHUELLER
              </span>
            </div>

            <div>
              <span className="inline-block px-3 py-1 bg-red-700/15 border border-red-700/30 text-red-400 rounded-full text-xs font-industrial tracking-[0.2em] mb-4">
                Enceradeira Industrial • {product.modelCode} • Vendas para Todo o Brasil
              </span>
              <h1 className="text-4xl md:text-6xl font-industrial font-bold text-white uppercase leading-tight mb-6">
                {product.name}
              </h1>
              <p className="text-zinc-300 text-lg font-light leading-relaxed mb-4">
                {product.seoDescription || product.description}
              </p>
              <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8">
                Modelo comercializado pela Enceradeira Schueller para clientes em todos os estados
                do Brasil, com referência comercial na Barra da Tijuca, Rio de Janeiro.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-10">
                {product.specs.map((spec) => (
                  <div
                    key={spec}
                    className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 px-4 py-3 rounded-md"
                  >
                    <div className="w-2 h-2 bg-red-600 rounded-full flex-shrink-0" />
                    <span className="text-xs font-industrial uppercase tracking-wider text-zinc-100">
                      {spec}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackProductConsultClick(product.id, product.name, product.category)
                  }
                  className="inline-flex items-center justify-center gap-3 bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-industrial tracking-[0.2em] text-sm uppercase rounded-md shadow-lg transition-all"
                >
                  <MessageSquare className="w-5 h-5" />
                  Consultar {product.modelCode} no WhatsApp
                </a>
                <Link
                  to="/#loja"
                  className="inline-flex items-center justify-center gap-2 border border-zinc-700 hover:border-zinc-500 text-zinc-200 px-6 py-4 font-industrial tracking-widest text-xs uppercase rounded-md transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar ao Catálogo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications & Verified Highlights */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12">
          <div className="p-8 bg-zinc-50 border-2 border-zinc-200 rounded-xl">
            <span className="text-red-700 font-industrial tracking-[0.25em] text-xs uppercase block mb-3">
              Aplicações Recomendadas
            </span>
            <h2 className="text-2xl md:text-3xl font-industrial font-bold text-zinc-900 uppercase mb-6">
              Onde utilizar a {product.modelCode}
            </h2>
            <ul className="space-y-4">
              {product.idealFor?.map((item) => (
                <li key={item} className="flex items-start gap-3 text-zinc-700 text-sm md:text-base">
                  <CheckCircle2 className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-zinc-50 border-2 border-zinc-200 rounded-xl">
            <span className="text-red-700 font-industrial tracking-[0.25em] text-xs uppercase block mb-3">
              Especificações Verificadas
            </span>
            <h2 className="text-2xl md:text-3xl font-industrial font-bold text-zinc-900 uppercase mb-6">
              Diferenciais da {product.name}
            </h2>
            <ul className="space-y-4">
              {product.highlights?.map((item) => (
                <li key={item} className="flex items-start gap-3 text-zinc-700 text-sm md:text-base">
                  <CheckCircle2 className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Compatible Accessories & Parts */}
      {compatibleAccessories.length > 0 && (
        <section className="py-20 px-6 bg-zinc-50 border-t border-zinc-200">
          <div className="container mx-auto">
            <span className="text-red-700 font-industrial tracking-[0.25em] text-xs uppercase block mb-3">
              Acessórios, Químicos e Reposição
            </span>
            <h2 className="text-3xl md:text-4xl font-industrial font-bold text-zinc-900 uppercase mb-10">
              Itens Compatíveis com a {product.modelCode}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {compatibleAccessories.map((acc) => (
                <article
                  key={acc.id}
                  className="bg-white border-2 border-zinc-200 rounded-lg p-5 flex flex-col hover:border-red-700 transition-colors"
                >
                  <div className="aspect-square mb-4 bg-white rounded-md overflow-hidden flex items-center justify-center">
                    <img
                      src={acc.imageUrl}
                      alt={acc.imageAlt}
                      width={600}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest mb-1">
                    {acc.category}
                  </span>
                  <h3 className="text-lg font-industrial font-bold text-zinc-900 uppercase mb-2">
                    {acc.name}
                  </h3>
                  <p className="text-zinc-600 text-xs leading-relaxed mb-6 flex-grow">
                    {acc.description}
                  </p>
                  <a
                    href={buildProductWhatsAppUrl(acc.name, acc.category)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackProductConsultClick(acc.id, acc.name, acc.category)}
                    className="w-full py-3 bg-zinc-900 hover:bg-red-700 text-white text-center font-industrial text-xs uppercase tracking-[0.2em] rounded-md transition-colors"
                  >
                    Consultar
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Maintenance & Local Support Callout */}
      <section className="py-16 px-6 bg-zinc-900 text-white">
        <div className="container mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-red-500 font-industrial text-xs uppercase tracking-[0.25em] mb-3">
              <Wrench className="w-4 h-4" />
              Vendas Nacionais e Referência na Barra da Tijuca, RJ
            </div>
            <h2 className="text-3xl font-industrial font-bold uppercase mb-3">
              Comercialização para Todo o Brasil e Suporte no Rio de Janeiro
            </h2>
            <p className="text-zinc-300 text-sm md:text-base font-light leading-relaxed">
              A Enceradeira Schueller comercializa a {product.modelCode}, discos, produtos químicos,
              peças e acessórios para clientes em todos os estados do Brasil, mantendo sua
              referência comercial e serviços de manutenção e recondicionamento a partir da{' '}
              {CONTACT_INFO.addressLine1} — {CONTACT_INFO.addressLine2}.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackQuoteRequestClick(`product_page_${product.slug}`)}
            className="inline-flex items-center gap-3 bg-red-700 hover:bg-red-600 text-white px-8 py-4 font-industrial tracking-[0.2em] text-xs uppercase rounded-md shadow-lg transition-all flex-shrink-0"
          >
            Falar com Especialista
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Other Schueller Models */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto">
          <span className="text-red-700 font-industrial tracking-[0.25em] text-xs uppercase block mb-3">
            Compare a Linha Industrial
          </span>
          <h2 className="text-3xl md:text-4xl font-industrial font-bold text-zinc-900 uppercase mb-10">
            Outros Modelos de Enceradeiras Schueller
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedModels.map((model) => (
              <Link
                key={model.id}
                to={`/produtos/${model.slug}`}
                onClick={() => trackProductClick(model.id, model.name)}
                className="group p-6 bg-zinc-50 border-2 border-zinc-200 rounded-xl hover:border-red-700 hover:bg-white transition-all flex flex-col"
              >
                <span className="text-xs font-industrial text-red-700 uppercase tracking-widest mb-2">
                  {model.modelCode}
                </span>
                <h3 className="text-xl font-industrial font-bold text-zinc-900 group-hover:text-red-700 uppercase mb-2 transition-colors">
                  {model.name}
                </h3>
                <p className="text-zinc-600 text-sm font-light mb-4 flex-grow">
                  {model.description}
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-industrial uppercase tracking-widest text-zinc-900 group-hover:text-red-700">
                  Ver especificações
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
