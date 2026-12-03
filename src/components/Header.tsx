import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { NAV_LINKS, SITE_ASSETS, WHATSAPP_URL } from '../data/siteConfig';

interface HeaderProps {
  isScrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md py-4 border-b border-zinc-800'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 md:gap-3 group flex-shrink-0">
          <img
            src={SITE_ASSETS.logo}
            alt="Schueller Logo"
            className="h-14 md:h-16 w-auto brightness-125 group-hover:scale-110 transition-transform"
          />
          <div className="hidden lg:block">
            <span className="block font-industrial text-[10px] font-bold leading-none text-red-500 uppercase tracking-[0.3em] mb-1">
              Enceradeiras
            </span>
            <span className="block font-industrial text-xl font-bold leading-none text-white uppercase">
              SCHUELLER
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-white/90 hover:text-white transition-colors uppercase tracking-wider whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-red-700 hover:bg-red-600 text-white px-5 py-2 rounded-sm font-industrial text-sm transition-all transform active:scale-95 shadow-lg shadow-red-900/20"
          >
            <Phone className="w-4 h-4" />
            Especialista
          </a>
        </div>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-zinc-950 border-b border-zinc-800 duration-300">
          <nav className="flex flex-col p-6 gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-industrial text-zinc-400 hover:text-red-500 py-2 border-b border-zinc-900 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-700 text-white py-4 text-center font-industrial tracking-widest rounded-sm"
            >
              Falar com Especialista
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
