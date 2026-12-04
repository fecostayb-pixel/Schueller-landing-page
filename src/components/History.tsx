import React from 'react';
import { motion } from 'framer-motion';
import { HISTORY_TIMELINE } from '../data/siteConfig';

export const History: React.FC = () => {
  return (
    <div className="py-24 px-6 bg-zinc-900">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-zinc-700">
              {HISTORY_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0.99, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1.5 w-[23px] h-[23px] bg-zinc-900 border-2 border-red-700 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-red-700 rounded-full" />
                  </div>
                  <span className="block text-3xl font-industrial font-bold text-white mb-2">
                    {item.year}
                  </span>
                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-md italic">
                    {item.event}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="text-red-600 font-industrial tracking-widest text-sm uppercase block mb-4">
              Nossa Origem
            </span>
            <h2 className="text-4xl md:text-6xl font-industrial font-bold text-white uppercase mb-8 leading-tight">
              Legado Alemão, <br />
              Engenharia Brasileira.
            </h2>
            <div className="space-y-6 text-zinc-300 font-light text-lg leading-relaxed">
              <p>
                A Enceradeira Industrial Schueller foi criada em 1966 pela família Schueler,
                desenvolvida por mentes brilhantes do ITA e baseada na robusta tecnologia alemã.
              </p>
              <p>
                Ao longo de mais de 50 anos, nos tornamos a referência máxima nacional pela
                qualidade inquestionável, robustez extrema e a fidelidade inabalável de nossos
                clientes em todo o Brasil.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
