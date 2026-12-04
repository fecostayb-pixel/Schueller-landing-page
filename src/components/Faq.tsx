import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteConfig';

export const Faq: React.FC = () => {
  return (
    <div className="py-24 px-6 bg-zinc-50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-red-700 font-industrial tracking-[0.3em] text-xs uppercase block mb-4">
            Tire Suas Dúvidas
          </span>
          <h2 className="text-4xl md:text-5xl font-industrial font-bold text-zinc-900 uppercase leading-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-zinc-600 mt-4 text-base md:text-lg font-light">
            Informações essenciais sobre nossas enceradeiras industriais, discos, peças e
            acessórios comercializados para todo o Brasil, além do atendimento na Barra da Tijuca,
            Rio de Janeiro.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group bg-white border-2 border-zinc-200 rounded-lg open:border-red-700 transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none font-industrial text-zinc-900 text-base md:text-lg uppercase tracking-wide">
                <span>{item.question}</span>
                <ChevronDown className="w-5 h-5 text-red-700 flex-shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-6 pb-6 text-zinc-600 text-sm md:text-base leading-relaxed font-light border-t border-zinc-100 pt-4">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
};
