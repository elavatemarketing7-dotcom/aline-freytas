import React from 'react';
import { X, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

interface LightboxProps {
  images: string[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ images, currentIndex, onClose, onNavigate }: LightboxProps) {
  if (currentIndex === null) return null;

  const currentImage = images[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    onNavigate(newIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    onNavigate(newIndex);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-[#0a0a0a]/98 flex flex-col items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Upper bar with close button */}
      <div className="absolute top-4 right-4 z-50">
        <button 
          onClick={onClose}
          className="p-3.5 rounded-full bg-black text-[#f0f0f0] hover:text-[#c5a059] transition-colors border border-white/10 cursor-pointer"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image View */}
      <div className="relative max-w-4xl w-full max-h-[75vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <img 
          src={currentImage} 
          alt={`Resultado Real ${currentIndex + 1}`} 
          className="max-w-full max-h-[75vh] object-contain rounded-2xl border border-white/10 shadow-2xl"
          referrerPolicy="no-referrer"
        />

        {/* Navigation Buttons - Large target for touch on mobile, but positioned well */}
        <button
          onClick={handlePrev}
          className="absolute left-2 p-3.5 rounded-full bg-black/85 hover:bg-black text-[#f0f0f0] hover:text-[#c5a059] transition-colors border border-white/10 cursor-pointer select-none"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-2 p-3.5 rounded-full bg-black/85 hover:bg-black text-[#f0f0f0] hover:text-[#c5a059] transition-colors border border-white/10 cursor-pointer select-none"
          aria-label="Próximo"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Info indicator */}
      <div className="mt-6 text-center text-xs text-white/60 max-w-md select-none">
        <p className="font-serif tracking-widest text-[#c5a059] uppercase text-xs mb-1 font-medium">
          Caso {currentIndex + 1} de {images.length}
        </p>
        <p className="text-[10px] italic flex items-center justify-center gap-1.5 opacity-75">
          <HelpCircle className="w-3 h-3 text-[#c5a059]" />
          Aviso: Os resultados podem variar de pessoa para pessoa de acordo com a anatomia individual.
        </p>
      </div>
    </div>
  );
}
