import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Palette de couleurs par section / scroll
const SCROLL_PALETTES = [
  { from: '#fdf2f8', mid: '#fce7f3', to: '#e0f2fe' }, // Hero    — rose→cyan
  { from: '#eff6ff', mid: '#dbeafe', to: '#f0fdf4' }, // Section 2 — bleu→vert
  { from: '#faf5ff', mid: '#ede9fe', to: '#fdf2f8' }, // Section 3 — violet→rose
  { from: '#f0fdf4', mid: '#dcfce7', to: '#eff6ff' }, // Section 4 — vert→bleu
  { from: '#fff7ed', mid: '#ffedd5', to: '#fdf4ff' }, // Section 5 — orange→violet
];

// Halos immobiles et sans filtre de flou : le dégradé suffit à les adoucir, et un
// flou animé en continu fait ramer toutes les pages, même là où il est caché.
const ORBS = [
  { size: 600, x: '10%',  y: '5%',  color: 'rgba(244,63,94,0.12)' },
  { size: 500, x: '70%',  y: '15%', color: 'rgba(6,182,212,0.10)' },
  { size: 400, x: '40%',  y: '60%', color: 'rgba(124,58,237,0.09)' },
  { size: 350, x: '80%',  y: '70%', color: 'rgba(245,158,11,0.08)' },
  { size: 300, x: '5%',   y: '75%', color: 'rgba(16,185,129,0.08)' },
];

export default function DynamicBackground({ children }) {
  const [palette, setPalette] = useState(0);

  // Scroll → changement de palette
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const idx = Math.min(
        Math.floor(progress * SCROLL_PALETTES.length),
        SCROLL_PALETTES.length - 1
      );
      setPalette(prev => prev === idx ? prev : idx);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const p = SCROLL_PALETTES[palette];

  return (
    <div className="relative min-h-screen">
      {/* Fond dégradé animé qui change au scroll */}
      <motion.div
        className="fixed inset-0 -z-20 pointer-events-none"
        animate={{
          background: `radial-gradient(ellipse at 50% 0%, ${p.mid} 0%, ${p.from} 50%, ${p.to} 100%)`,
        }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />

      {/* Halos de couleur */}
      {ORBS.map((orb) => (
        <div
          key={orb.color}
          className="fixed -z-10 rounded-full pointer-events-none"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            opacity: 0.85,
          }}
        />
      ))}

      {/* Grain de texture subtil */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Contenu */}
      {children}
    </div>
  );
}
