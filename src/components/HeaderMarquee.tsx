import React, { useRef } from 'react';

interface MarqueeItem {
  label: string;
  targetId: string;
}

export default function HeaderMarquee() {
  const marqueeItems: MarqueeItem[] = [
    { label: "Sobre Mim", targetId: "sobre" },
    { label: "Prova Visual", targetId: "resultados" },
    { label: "Harmonização de 💚", targetId: "destaques" },
    { label: "Onde nos Encontrar", targetId: "endereco" },
    { label: "Contato", targetId: "contato" },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Duplicate items to ensure seamless infinite looping
  const duplicatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="sticky top-0 z-40 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 py-3 overflow-hidden select-none">
      <div className="relative w-full flex items-center">
        {/* Soft shadow gradients on edges for premium depth */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

        <div className="flex whitespace-nowrap animate-marquee">
          {duplicatedItems.map((item, index) => (
            <button
              key={`${item.targetId}-${index}`}
              onClick={() => handleScroll(item.targetId)}
              className="mx-6 text-xs uppercase tracking-widest text-white/75 hover:text-[#c5a059] transition-colors duration-300 font-medium flex items-center gap-2 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
