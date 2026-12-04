import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { FLAGSHIP_MODELS } from '../data/products';
import {
  CONTACT_INFO,
  FOOTER_LINE_LINKS,
  FOOTER_MENU_LINKS,
  SITE_ASSETS,
} from '../data/siteConfig';
import { trackWhatsAppClick } from '../utils/analytics';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 selection:bg-red-700">
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row justify-between gap-20 mb-20">
          <div className="max-w-md">
            <div className="flex items-center gap-4 mb-8">
              <img
                src={SITE_ASSETS.logo}
                alt="Logotipo Enceradeiras Schueller"
                width={48}
                height={48}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto brightness-125"
              />
              <div>
                <span className="block text-[10px] font-black text-red-600 uppercase tracking-[0.4em] leading-none mb-1">
                  Enceradeiras
                </span>
                <span className="block text-2xl font-black text-white uppercase leading-none tracking-tight">
                  Schueller
                </span>
              </div>
            </div>

            <p className="text-zinc-500 text-sm leading-relaxed mb-6 font-medium">
              Equipamentos profissionais de limpeza e enceradeiras industriais Schueller. Referência
              comercial na Barra da Tijuca, Rio de Janeiro, com vendas de equipamentos, discos,
              peças, acessórios e produtos químicos para todos os estados do Brasil.
            </p>

            <p className="text-zinc-600 text-xs leading-relaxed">
              {CONTACT_INFO.addressLine1} — {CONTACT_INFO.addressLine2}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-20">
            <div>
              <h4 className="text-white text-[11px] font-black uppercase tracking-[0.3em] mb-10 relative inline-block">
                Menu
                <div className="absolute -bottom-3 left-0 w-10 h-[2px] bg-red-700" />
              </h4>
              <ul className="space-y-4">
                {FOOTER_MENU_LINKS.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={`/${item.href}`}
                      className="text-zinc-500 text-[11px] font-bold hover:text-white transition-colors uppercase tracking-widest block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-[11px] font-black uppercase tracking-[0.3em] mb-10 relative inline-block">
                Linhas &amp; Modelos
                <div className="absolute -bottom-3 left-0 w-10 h-[2px] bg-red-700" />
              </h4>
              <ul className="space-y-4">
                {FLAGSHIP_MODELS.map((model) => (
                  <li key={model.id}>
                    <Link
                      to={`/produtos/${model.slug}`}
                      className="text-zinc-500 text-[11px] font-bold hover:text-white transition-colors uppercase tracking-widest block"
                    >
                      Enceradeira {model.modelCode}
                    </Link>
                  </li>
                ))}
                {FOOTER_LINE_LINKS.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={`/${item.href}`}
                      className="text-zinc-500 text-[11px] font-bold hover:text-white transition-colors uppercase tracking-widest block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1 border-t md:border-t-0 border-zinc-900 pt-12 md:pt-0">
              <h4 className="text-white text-[11px] font-black uppercase tracking-[0.3em] mb-10 relative inline-block">
                Suporte
                <div className="absolute -bottom-3 left-0 w-10 h-[2px] bg-red-700" />
              </h4>
              <div className="space-y-8">
                <div>
                  <p className="text-[9px] font-black text-red-600 uppercase tracking-widest mb-2">
                    WhatsApp Comercial
                  </p>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('footer')}
                    className="text-white text-xl font-black hover:text-red-500 transition-colors whitespace-nowrap"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-[9px] font-black text-red-600 uppercase tracking-widest mb-2">
                    E-mail Direto
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.supportEmail}`}
                    className="text-white text-sm font-bold hover:text-red-500 transition-colors"
                  >
                    {CONTACT_INFO.supportEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-zinc-600 text-[9px] font-black uppercase tracking-[0.4em] text-center md:text-left">
            © {new Date().getFullYear()} ENCERADEIRAS SCHUELLER. QUALIDADE E TRADIÇÃO INDUSTRIAL
            DESDE 1966.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-zinc-500 hover:text-white transition-all text-[10px] font-black tracking-widest uppercase"
          >
            Topo
            <div className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-red-700 group-hover:bg-red-700 group-hover:text-white transition-all">
              <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
