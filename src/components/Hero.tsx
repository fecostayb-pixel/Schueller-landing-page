import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SITE_ASSETS, WHATSAPP_URL } from '../data/siteConfig';
import { trackWhatsAppClick } from '../utils/analytics';

const HERO_MEDIA_MASK_STYLE: React.CSSProperties = {
  maskImage: 'radial-gradient(circle at center, black 40%, transparent 70%)',
  WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 70%)',
};

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isClient, setIsClient] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (matches: boolean) => {
      setPrefersReducedMotion(matches);
      if (matches) {
        setIsVideoPlaying(false);
      }
    };

    updatePreference(mediaQuery.matches);
    const handleChange = (event: MediaQueryListEvent) => updatePreference(event.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const shouldRenderVideo = isClient && !prefersReducedMotion && !videoFailed;

  useEffect(() => {
    if (!shouldRenderVideo) return;
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsVideoPlaying(false);
      });
    }
  }, [shouldRenderVideo]);

  return (
    <div className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-transparent to-zinc-950 z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-red-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute inset-0 flex items-center justify-center z-0">
        <img
          src={SITE_ASSETS.heroPrimary}
          alt="Enceradeira Industrial Schueller com escova e disco profissional para pisos"
          width={1024}
          height={571}
          fetchPriority="high"
          decoding="sync"
          style={HERO_MEDIA_MASK_STYLE}
          className={`w-full h-full object-cover md:object-contain scale-125 md:scale-150 brightness-[0.65] transition-opacity duration-500 ${
            isVideoPlaying ? 'opacity-0' : 'opacity-80'
          }`}
        />
        {shouldRenderVideo && (
          <video
            ref={videoRef}
            src={SITE_ASSETS.heroVideo}
            poster={SITE_ASSETS.heroFallback}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onPlaying={() => setIsVideoPlaying(true)}
            onError={() => {
              setVideoFailed(true);
              setIsVideoPlaying(false);
            }}
            style={HERO_MEDIA_MASK_STYLE}
            className={`absolute inset-0 w-full h-full object-cover md:object-contain scale-125 md:scale-150 brightness-[0.65] pointer-events-none transition-opacity duration-500 ${
              isVideoPlaying ? 'opacity-80' : 'opacity-0'
            }`}
          />
        )}
      </div>

      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto mt-10">
        <motion.div
          initial={{ opacity: 0.99, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1 bg-red-700/10 border border-red-700/20 text-red-400 rounded-full text-xs font-industrial tracking-[0.2em] mb-6">
            Barra da Tijuca, RJ • Vendas para Todo o Brasil
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-industrial font-bold mb-6 text-white drop-shadow-2xl shadow-black">
            A Referência em Enceradeiras Industriais
          </h1>
          <p className="text-lg md:text-xl text-zinc-200 max-w-3xl mx-auto mb-10 font-light leading-relaxed drop-shadow-md">
            Equipamentos profissionais de limpeza e enceradeiras industriais Schueller (S-300,
            S-350, S-410 e S-510), discos, peças e acessórios com vendas para todo o Brasil e
            referência comercial na Barra da Tijuca, Rio de Janeiro.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-semibold tracking-widest uppercase">
            <a
              href="#loja"
              className="group relative px-8 py-4 bg-white text-black font-industrial overflow-hidden flex items-center gap-2 transition-all hover:bg-zinc-200"
            >
              Consultar Agora
              <ArrowRight className="w-4 h-4 transition-all group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('hero')}
              className="px-8 py-4 border border-zinc-600 bg-black/40 backdrop-blur-sm text-white font-industrial hover:bg-black/60 transition-colors"
            >
              Falar com Especialista
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <ChevronDown className="w-6 h-6 text-zinc-500" />
      </div>
    </div>
  );
};
