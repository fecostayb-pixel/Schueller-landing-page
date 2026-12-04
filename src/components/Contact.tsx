import React from 'react';
import { Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteConfig';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

export const Contact: React.FC = () => {
  return (
    <div className="py-24 px-6 bg-white">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-red-700 font-industrial tracking-widest text-sm uppercase block mb-4">
              Barra da Tijuca, RJ • Vendas para Todo o Brasil
            </span>
            <h2 className="text-4xl md:text-6xl font-industrial font-bold text-zinc-900 uppercase mb-12 leading-tight">
              Vamos Falar <br />
              de Qualidade.
            </h2>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-zinc-100 border-2 border-zinc-200 flex items-center justify-center flex-shrink-0 group-hover:border-red-700 transition-colors rounded-xl">
                  <MapPin className="w-6 h-6 text-red-700" />
                </div>
                <div>
                  <h3 className="font-industrial text-zinc-900 mb-2 uppercase tracking-widest text-sm">
                    Localização
                  </h3>
                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 hover:text-red-700 transition-colors text-sm leading-relaxed block"
                  >
                    {CONTACT_INFO.addressLine1} <br />
                    {CONTACT_INFO.addressLine2}
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-zinc-100 border-2 border-zinc-200 flex items-center justify-center flex-shrink-0 group-hover:border-red-700 transition-colors rounded-xl">
                  <Mail className="w-6 h-6 text-red-700" />
                </div>
                <div>
                  <h3 className="font-industrial text-zinc-900 mb-2 uppercase tracking-widest text-sm">
                    E-mail
                  </h3>
                  <a
                    href={`mailto:${CONTACT_INFO.commercialEmail}`}
                    className="text-zinc-600 hover:text-red-700 transition-colors text-sm"
                  >
                    {CONTACT_INFO.commercialEmail}
                  </a>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-zinc-100 border-2 border-zinc-200 flex items-center justify-center flex-shrink-0 group-hover:border-red-700 transition-colors rounded-xl">
                  <Phone className="w-6 h-6 text-red-700" />
                </div>
                <div>
                  <h3 className="font-industrial text-zinc-900 mb-2 uppercase tracking-widest text-sm">
                    Atendimento
                  </h3>
                  <a
                    href={`tel:${CONTACT_INFO.phoneE164.replace(/-/g, '')}`}
                    onClick={() => trackPhoneClick('contact')}
                    className="text-zinc-600 hover:text-red-700 transition-colors text-sm"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('contact')}
                className="inline-flex items-center gap-4 bg-green-600 hover:bg-green-700 text-white px-10 py-5 font-industrial tracking-widest text-sm transition-all rounded-xl shadow-xl shadow-green-600/20"
              >
                <MessageSquare className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div className="h-[500px] bg-zinc-100 rounded-2xl border-2 border-zinc-200 overflow-hidden hover:border-red-700 transition-all duration-500 shadow-xl">
            <iframe
              src={CONTACT_INFO.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Enceradeiras Schueller na Barra da Tijuca, Rio de Janeiro"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
