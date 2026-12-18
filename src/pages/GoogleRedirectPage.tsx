import React, { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { getGoogleRedirectSeoMeta, usePageSeo } from '../data/seo';
import { SITE_ASSETS, WHATSAPP_DISPLAY, WHATSAPP_GOOGLE_URL } from '../data/siteConfig';
import {
  trackGoogleWhatsAppManualClick,
  trackGoogleWhatsAppRedirect,
} from '../utils/analytics';

export const GoogleRedirectPage: React.FC = () => {
  const seoMeta = useMemo(() => getGoogleRedirectSeoMeta(), []);
  usePageSeo(seoMeta);

  useEffect(() => {
    return trackGoogleWhatsAppRedirect(() => {
      window.location.replace(WHATSAPP_GOOGLE_URL);
    }, 350);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center px-6 py-12 selection:bg-red-700 selection:text-white">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center shadow-2xl">
        <img
          src={SITE_ASSETS.logo}
          alt="Enceradeiras Schueller"
          className="h-12 w-auto mx-auto mb-6 object-contain"
        />

        <span className="inline-block px-3 py-1 bg-red-700/15 border border-red-700/30 text-red-400 rounded-full text-xs font-industrial tracking-[0.2em] uppercase mb-4">
          Atendimento Comercial
        </span>

        <h1 className="text-2xl md:text-3xl font-industrial font-bold text-white uppercase tracking-wide mb-3">
          Redirecionando para o WhatsApp...
        </h1>

        <p className="text-zinc-300 text-sm font-light leading-relaxed mb-8">
          Estamos conectando você ao atendimento da Enceradeiras Schueller. Se o
          WhatsApp não abrir automaticamente, clique no botão abaixo.
        </p>

        <a
          href={WHATSAPP_GOOGLE_URL}
          rel="noopener noreferrer"
          onClick={trackGoogleWhatsAppManualClick}
          className="w-full inline-flex items-center justify-center gap-3 bg-red-700 hover:bg-red-600 text-white px-6 py-4 font-industrial tracking-[0.18em] text-sm uppercase rounded-md shadow-lg transition-colors"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          Abrir WhatsApp agora
        </a>

        <p className="text-zinc-500 text-xs mt-4">
          WhatsApp Comercial: {WHATSAPP_DISPLAY}
        </p>

        <div className="mt-6 pt-6 border-t border-zinc-800">
          <Link
            to="/"
            className="text-xs font-industrial uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
          >
            Ir para o site da Enceradeiras Schueller
          </Link>
        </div>
      </div>
    </main>
  );
};
