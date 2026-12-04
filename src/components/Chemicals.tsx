import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, ShieldCheck, Sparkles } from 'lucide-react';

const CHEMICAL_FEATURES = [
  {
    icon: Droplets,
    title: 'PH Neutro',
    desc: 'Seguro para porcelanatos, mármores e granitos. Não corrói superfícies.',
  },
  {
    icon: Sparkles,
    title: 'Brilho Intenso',
    desc: 'Nano-tecnologia que preenche micro-fissuras e reflete a luz uniformemente.',
  },
  {
    icon: ShieldCheck,
    title: 'Antiderrapante',
    desc: 'Segurança operacional em pisos molhados ou polidos. Certificação industrial.',
  },
];

export const Chemicals: React.FC = () => {
  return (
    <div className="py-24 px-6 bg-zinc-50">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0.99, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-red-700 font-industrial tracking-widest text-xs uppercase mb-4 block">
              Química de Performance
            </span>
            <h2 className="text-4xl md:text-6xl font-industrial font-bold text-zinc-900 uppercase mb-6">
              Limpadores Industriais
            </h2>
            <p className="text-lg text-zinc-600 leading-relaxed font-light">
              Fórmulas balanceadas que limpam profundamente sem agredir. Realçam o brilho com
              efeito antiderrapante.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {CHEMICAL_FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.99, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 bg-white border-2 border-zinc-200 rounded-lg text-center group hover:border-red-700 hover:shadow-xl transition-all"
              >
                <Icon className="w-12 h-12 text-zinc-400 mx-auto mb-6 group-hover:text-red-700 transition-colors" />
                <h3 className="text-xl font-industrial font-bold text-zinc-900 mb-4 uppercase tracking-widest">
                  {item.title}
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href="#loja"
            className="px-12 py-5 bg-red-700 text-white font-industrial tracking-[0.3em] uppercase text-xs hover:bg-red-800 transition-all rounded-md shadow-lg"
          >
            Ver Linha Química Completa
          </a>
        </div>
      </div>
    </div>
  );
};
