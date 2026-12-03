import React from 'react';
import { Hero } from '../components/Hero';
import { Catalog } from '../components/Catalog';
import { Chemicals } from '../components/Chemicals';
import { Reconditioning } from '../components/Reconditioning';
import { History } from '../components/History';
import { Contact } from '../components/Contact';

export const HomePage: React.FC = () => {
  return (
    <main>
      <section id="home">
        <Hero />
      </section>
      <div className="h-32 bg-gradient-to-b from-zinc-950 via-zinc-100 to-white" />
      <section id="loja" className="bg-white">
        <Catalog />
      </section>
      <section id="quimicos" className="bg-zinc-50">
        <Chemicals />
      </section>
      <section id="recondicionamento" className="bg-white">
        <Reconditioning />
      </section>
      <section id="historia" className="bg-zinc-900">
        <History />
      </section>
      <section id="contato" className="bg-white">
        <Contact />
      </section>
    </main>
  );
};
