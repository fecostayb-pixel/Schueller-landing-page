import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORY_SORT_ORDER, Product, PRODUCTS } from '../data/products';
import { buildProductWhatsAppUrl, SITE_ASSETS } from '../data/siteConfig';
import { trackProductClick, trackProductConsultClick } from '../utils/analytics';

const ITEMS_PER_PAGE = 12;

export const Catalog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(PRODUCTS.map((p) => p.category))).sort((a, b) => {
      const idxA = CATEGORY_SORT_ORDER.indexOf(a);
      const idxB = CATEGORY_SORT_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });

    return [
      { id: 'all', label: 'Todos' },
      ...uniqueCategories.map((cat) => ({
        id: cat,
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
      })),
    ];
  }, []);

  const filteredProducts = useMemo(() => {
    return activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleConsultClick = (product: Product) => {
    trackProductConsultClick(product.id, product.name, product.category);
    const whatsappLink = buildProductWhatsAppUrl(product.name, product.category);
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white py-24 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-red-700 font-industrial tracking-[0.3em] text-sm uppercase block mb-4">
              Catálogo Oficial Schueller • Vendas para Todo o Brasil
            </span>
            <h2 className="text-4xl md:text-6xl font-industrial font-bold text-zinc-900 uppercase leading-tight">
              Catálogo Completo
            </h2>
            <p className="text-zinc-600 mt-4 text-lg">
              Enceradeiras industriais para limpeza de pisos, discos para enceradeira industrial,
              produtos químicos, peças e acessórios comercializados para todos os estados do Brasil.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 text-xs font-industrial uppercase tracking-widest transition-all rounded-full border-2 ${
                  activeCategory === cat.id
                    ? 'bg-red-700 border-red-700 text-white shadow-lg'
                    : 'border-zinc-300 text-zinc-700 hover:border-red-700 hover:text-red-700 bg-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {paginatedProducts.map((product) => {
              const productPath = product.slug ? `/produtos/${product.slug}` : null;

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0.99, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group bg-white border-2 border-zinc-200 p-5 rounded-lg hover:border-red-700 hover:shadow-xl transition-all flex flex-col"
                >
                  <div className="aspect-square mb-6 overflow-hidden bg-white relative flex items-center justify-center rounded-md group-hover:bg-zinc-50 transition-colors">
                    {productPath ? (
                      <Link
                        to={productPath}
                        onClick={() => trackProductClick(product.id, product.name)}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <img
                          src={product.imageUrl || SITE_ASSETS.logo}
                          alt={product.imageAlt}
                          width={600}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                        />
                      </Link>
                    ) : (
                      <img
                        src={product.imageUrl || SITE_ASSETS.logo}
                        alt={product.imageAlt}
                        width={600}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute top-4 right-4 bg-red-700 text-white px-3 py-1 text-[10px] font-industrial rounded-full shadow-lg z-10 pointer-events-none">
                      OFICIAL
                    </div>
                  </div>

                  <div className="flex-grow">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-2">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold font-industrial text-zinc-900 mb-3 group-hover:text-red-700 transition-colors uppercase leading-tight">
                      {productPath ? (
                        <Link
                          to={productPath}
                          onClick={() => trackProductClick(product.id, product.name)}
                          className="hover:text-red-700 transition-colors"
                        >
                          {product.name}
                        </Link>
                      ) : (
                        product.name
                      )}
                    </h3>
                    <div className="text-zinc-600 text-xs mb-6 font-light leading-relaxed line-clamp-2">
                      {product.description}
                    </div>
                    <div className="space-y-2 mb-6">
                      {product.specs.slice(0, 3).map((spec, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-[10px] text-zinc-500 font-light uppercase tracking-wider"
                        >
                          <div className="w-1 h-1 bg-red-700 rounded-full" />
                          {spec}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto space-y-3">
                    {productPath && (
                      <Link
                        to={productPath}
                        onClick={() => trackProductClick(product.id, product.name)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-industrial uppercase tracking-widest text-zinc-600 hover:text-red-700 transition-colors"
                      >
                        Ver especificações
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => handleConsultClick(product)}
                      className="w-full py-4 bg-red-700 text-white font-industrial font-bold text-xs uppercase tracking-[0.2em] hover:bg-red-800 transition-all flex items-center justify-center gap-2 rounded-md shadow-lg"
                    >
                      <div className="w-5 h-5 flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.877 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.553 4.189 1.602 6.06L0 24l6.105-1.602a11.834 11.834 0 005.937 1.597h.005c6.637 0 12.032-5.398 12.035-12.032.003-3.218-1.251-6.242-3.525-8.514z" />
                        </svg>
                      </div>
                      Consultar
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentPage(idx + 1)}
                className={`w-10 h-10 rounded text-sm font-bold transition-all ${
                  currentPage === idx + 1
                    ? 'bg-red-700 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center border-2 border-dashed border-zinc-300 rounded-lg bg-zinc-50">
            <p className="text-zinc-500 font-industrial tracking-widest uppercase">
              Nenhum produto encontrado nesta categoria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
