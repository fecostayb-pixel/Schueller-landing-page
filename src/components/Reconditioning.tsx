import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CircleCheckBig } from 'lucide-react';
import { RECONDITIONING_CHECKLIST, SITE_ASSETS, WHATSAPP_URL } from '../data/siteConfig';
import { trackQuoteRequestClick } from '../utils/analytics';

export const Reconditioning: React.FC = () => {
  return (
    <div className="py-24 px-6 bg-white overflow-x-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0.99, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="min-w-0"
        >
          <span className="text-red-700 font-industrial tracking-widest text-sm uppercase block mb-4">
            Serviços Premium • Assistência Técnica
          </span>
          <h2 className="text-4xl md:text-6xl font-industrial font-bold text-zinc-900 uppercase mb-8 leading-tight">
            Manutenção e Recondicionamento de Equipamentos
          </h2>
          <p className="text-xl text-zinc-600 mb-8 font-light leading-relaxed">
            Reformamos e realizamos manutenção de enceradeiras industriais de{' '}
            <span className="text-zinc-900 font-medium">qualquer marca</span>. Entregamos seu
            equipamento antigo como novo, com garantia oficial e durabilidade estendida.
          </p>

          <div className="space-y-4 mb-10">
            {RECONDITIONING_CHECKLIST.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CircleCheckBig className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                <span className="text-zinc-700 text-sm tracking-wide">{item}</span>
              </div>
            ))}
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackQuoteRequestClick('reconditioning')}
            className="inline-flex items-center gap-3 bg-red-700 text-white px-8 py-4 font-industrial tracking-[0.2em] text-sm hover:bg-red-800 transition-all rounded-lg shadow-lg"
          >
            Solicitar Orçamento de Reforma
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.99, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative grid grid-cols-2 gap-4 min-w-0"
        >
          <div className="space-y-4 min-w-0">
            <div className="aspect-[4/5] bg-zinc-100 rounded-2xl overflow-hidden relative group border-2 border-zinc-200">
              <img
                src={SITE_ASSETS.recondInitial}
                alt="Enceradeira industrial antes do recondicionamento técnico Schueller"
                width={600}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-industrial tracking-widest text-zinc-900 rounded-full">
                ESTADO INICIAL
              </div>
            </div>

            <div className="aspect-square bg-zinc-100 rounded-2xl overflow-hidden relative group border-2 border-zinc-200">
              <img
                src={SITE_ASSETS.recondReview}
                alt="Revisão técnica de motor, rolamentos e engrenagens de enceradeira industrial"
                width={600}
                height={600}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-industrial tracking-widest text-zinc-900 rounded-full">
                REVISÃO TÉCNICA
              </div>
            </div>
          </div>

          <div className="pt-12 min-w-0">
            <div className="aspect-[4/6] bg-zinc-100 rounded-2xl overflow-hidden border-4 border-red-700 relative shadow-2xl shadow-red-700/20">
              <img
                src={SITE_ASSETS.recondFinal}
                alt="Enceradeira industrial recondicionada com repintura eletrostática no padrão Schueller"
                width={600}
                height={900}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                <div className="bg-red-700 self-start px-3 py-1 text-[10px] font-industrial tracking-widest mb-2 uppercase rounded-full text-white">
                  Resultado Final
                </div>
                <p className="text-white font-industrial text-base sm:text-xl">PADRÃO SCHUELLER</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
