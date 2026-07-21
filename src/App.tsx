import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  MessageSquare, 
  Instagram, 
  MapPin, 
  Shield, 
  Check, 
  Star, 
  Clock, 
  User, 
  Video, 
  Volume2, 
  VolumeX, 
  Award, 
  Heart, 
  ArrowRight, 
  HelpCircle,
  TrendingUp,
  Map,
  Compass
} from 'lucide-react';
import HeaderMarquee from './components/HeaderMarquee';
import WelcomeQuiz from './components/WelcomeQuiz';
import Lightbox from './components/Lightbox';

// ================= EXPERT CONFIGURATION =================
const EXPERT = {
  name: "Dra. Aliny Freitas",
  profession: "Harmonização Facial • CRBM 65549",
  address: "Av. Afonso Pena, 4321 - Jardim dos Estados, Campo Grande - MS",
  whatsappUrl: "https://api.whatsapp.com/send/?phone=67992019994&text&type=phone_number&app_absent=0",
  instagramUrl: "https://www.instagram.com/dra.alinyfreitas/",
  videoUrl: "https://i.imgur.com/lwhJJSJ.mp4"
};

// ================= IMAGES (CUSTOMIZABLE GALLERIES) =================
const IMAGES = {
  // Photos of the Expert
  expertHero: "https://i.imgur.com/hdjj6lb.png",      // Main photo
  expertSecondary: "https://i.imgur.com/Ee4frZX.png", // Bio photo
  expertTertiary: "https://i.imgur.com/gQ0fW7J.png",  // Clinical scene / bastidores
  
  // Results / Before and After Gallery
  provasSociais: [
    "https://i.imgur.com/CKpOxBf.png",
    "https://i.imgur.com/A7Z3C8I.png",
    "https://i.imgur.com/MaTz9DK.png",
    "https://i.imgur.com/oVSZp39.png"
  ],

  // Feedbacks / Hearts / Destaque de 💚 Gallery
  destaqueVerdes: [
    "https://i.imgur.com/jWukN8a.png",
    "https://i.imgur.com/QvY2aJW.png",
    "https://i.imgur.com/mPVrFxC.png"
  ]
};

export default function App() {
  // Quiz Overlay state - Opens by default
  const [showQuiz, setShowQuiz] = useState(true);
  
  // Lightbox State
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Video Muted State
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Auto-play trigger support for mobile
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay was prevented, waiting for interaction:", error);
      });
    }
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsVideoMuted(videoRef.current.muted);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f0f0f0] font-sans antialiased overflow-x-hidden relative">
      
      {/* Background Gradients for Elegance */}
      <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] h-[500px] bg-[#c5a059]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[35%] left-[10%] w-[300px] h-[300px] bg-[#c5a059]/3 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-[70%] right-[10%] w-[400px] h-[400px] bg-[#c5a059]/4 rounded-full blur-[100px] pointer-events-none" />

      {/* ================= INTRODUCTORY QUIZ OVERLAY ================= */}
      {showQuiz && (
        <WelcomeQuiz 
          onClose={() => setShowQuiz(false)} 
          whatsappUrl={EXPERT.whatsappUrl} 
        />
      )}

      {/* ================= STICKY SLOW HEADER MARQUEE ================= */}
      <HeaderMarquee />

      {/* ================= HERO & VIDEO BLOCK (COMBINED INTEGRATION) ================= */}
      <section id="inicio" className="relative pt-6 pb-16 md:py-24 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          {/* Main Visual Header */}
          <div className="text-center mb-10 md:mb-16">
            <span className="inline-block text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-semibold border border-white/10 px-4 py-1.5 rounded-full bg-white/5 mb-3">
              MÉTODO EXCLUSIVO DE REJUVENESCIMENTO E SIMETRIA
            </span>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-[#f0f0f0] leading-tight max-w-4xl mx-auto">
              Sua beleza merece o <span className="gold-text-gradient font-medium italic">máximo refinamento</span>, sem excessos clínicos.
            </h1>
            <p className="text-xs md:text-sm text-white/60 mt-4 max-w-xl mx-auto leading-relaxed">
              Resgatando a harmonia jovem das suas feições através de microdoses inteligentes e sensibilidade artística com o selo de segurança de quem é autoridade no assunto.
            </p>
          </div>

          {/* ================= PRESIGNATURE VIDEO AND PERSUASIVE PARAGRAPH ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-5 md:p-8 shadow-[0_0_80px_rgba(197,160,89,0.15)] mb-16 relative">
            
            {/* Video Side: Beautiful native aspect ratio player */}
            <div className="lg:col-span-7 relative group rounded-2xl overflow-hidden bg-black border border-white/10 shadow-inner">
              <video
                ref={videoRef}
                src={EXPERT.videoUrl}
                className="w-full h-auto aspect-video md:aspect-auto object-cover max-h-[480px]"
                autoPlay
                loop
                muted={isVideoMuted}
                playsInline
                referrerPolicy="no-referrer"
              />
              
              {/* Gold light reflections on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Unmute/Mute Toggle Indicator */}
              <button
                onClick={toggleMute}
                className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-[#0a0a0a]/90 backdrop-blur border border-white/15 text-xs text-[#c5a059] font-semibold uppercase tracking-wider py-2 px-3.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                {isVideoMuted ? (
                  <>
                    <VolumeX className="w-4 h-4 text-[#c5a059]" />
                    <span>Clique para ouvir</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                    <span>Áudio Ativo</span>
                  </>
                )}
              </button>

              <div className="absolute top-4 left-4 z-20 pointer-events-none">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur border border-emerald-500/30 text-[9px] uppercase tracking-widest text-emerald-400 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Procedimento Real
                </span>
              </div>
            </div>

            {/* Text Side: Beautifully integrated */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-4 lg:pl-4">
              <h3 className="font-serif text-xl md:text-2xl text-[#c5a059] italic font-medium leading-snug">
                Beleza com técnica e sensibilidade.
              </h3>
              <p className="text-xs md:text-sm text-white/80 leading-relaxed font-light">
                Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito.
              </p>
              <p className="text-xs md:text-sm text-white/80 leading-relaxed font-light">
                Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única, e merece atenção especial.
              </p>
              
              <div className="pt-2">
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#c5a059] hover:text-[#f0f0f0] transition-colors duration-300 font-bold cursor-pointer"
                >
                  Conhecer minha história <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* ================= HERO SECTION (FIRST FOLD WITH BIG PORTRAIT) ================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8">
            
            {/* Left Column: Headline and dynamic CTAs */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
              <div className="flex items-center gap-2">
                <span className="w-6 h-px bg-[#c5a059]" />
                <span className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold">
                  CONEXÃO EXCLUSIVA E PESSOAL
                </span>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-[#f0f0f0] font-light leading-snug">
                “Eu não mudo traços. Eu revelo a sua melhor versão com <span className="italic font-medium text-[#c5a059]">discrição e elegância</span>.”
              </h2>

              <p className="text-xs md:text-sm text-white/60 leading-relaxed font-light">
                A verdadeira harmonização é aquela que todos reparam, mas ninguém sabe o que foi feito. Esqueça os exageros clínicos artificiais. Minha missão é entregar naturalidade, segurança estrutural e um acolhimento VIP único.
              </p>

              {/* Principal CTA with Objections treatment */}
              <div className="pt-4 flex flex-col space-y-3 max-w-md">
                <a
                  href={EXPERT.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-4 px-6 rounded-2xl gold-gradient text-black font-bold text-xs md:text-sm tracking-widest uppercase text-center shadow-[0_0_35px_rgba(197,160,89,0.3)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 text-black" />
                  Agendar consulta no WhatsApp
                </a>
                
                <div className="flex items-center justify-center lg:justify-start gap-4 text-[10px] text-white/40 px-2">
                  <span className="flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#c5a059]" />
                    Atendimento 100% Personalizado
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]/30" />
                  <span>Sem compromisso inicial</span>
                </div>
              </div>
            </div>

            {/* Right Column: High quality framed portrait */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-[#141414] shadow-[0_0_80px_rgba(197,160,89,0.15)] group">
                <img 
                  src={IMAGES.expertHero} 
                  alt="Dra. Aliny Freitas" 
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badge - Luxury details */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#0a0a0a]/90 backdrop-blur border border-white/10 p-3.5 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#c5a059] tracking-wider uppercase">Dra. Aliny Freitas</p>
                    <p className="text-[9px] uppercase tracking-widest text-white/40 mt-0.5">CRBM 65549 • Especialista</p>
                  </div>
                  <div className="h-8 w-px bg-white/10" />
                  <div className="text-right">
                    <p className="text-[9px] text-white/30 uppercase tracking-widest">Foco em</p>
                    <p className="text-xs font-bold text-emerald-400">Naturalidade</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= BIOGRAPHY / "QUEM SOU EU" ================= */}
      <section id="sobre" className="py-20 bg-black/20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left column: Professional Secondary Portrait with Gold details */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="relative w-full max-w-sm mx-auto aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                <img 
                  src={IMAGES.expertSecondary} 
                  alt="Dra. Aliny Freitas no consultório" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gold Frame Corner Elements for premium editorial style */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#c5a059]/40" />
                <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#c5a059]/40" />
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#c5a059]/40" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#c5a059]/40" />
              </div>
              
              <div className="mt-4 text-center">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a059]/60 italic font-medium">
                  Dra. Aliny Freitas em atendimento individualizado
                </span>
              </div>
            </div>

            {/* Right column: Rich, human biographical copy */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-bold">
                CONHEÇA A SUA ESPECIALISTA
              </span>
              
              <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#f0f0f0] font-light leading-tight">
                Ciência aplicada à <span className="italic font-medium text-[#c5a059]">beleza real</span>.
              </h2>

              <div className="space-y-4 text-xs md:text-sm text-white/85 leading-relaxed font-light">
                <p>
                  Minha abordagem na estética biomolecular é desenhada sob medida para quem busca longevidade celular e refinamento visual. Entendo que o rosto é uma tela viva e tridimensional, onde pequenos ajustes geram impactos emocionais profundos de autoestima.
                </p>
                <p>
                  Não sigo padrões industriais de volume. Dedico o meu tempo a mapear a musculatura de cada paciente, priorizando materiais de altíssima biocompatibilidade mundial que envelhecem de forma saudável com você.
                </p>
              </div>

              {/* Differentials in bullet format */}
              <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#c5a059] uppercase tracking-wider font-sans">Avaliação Ultra Sincera</h4>
                    <p className="text-[11px] text-white/50 mt-0.5">Apenas indico os procedimentos que trarão benefícios reais à sua fisionomia.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#c5a059] uppercase tracking-wider font-sans">Anatomia Mapeada</h4>
                    <p className="text-[11px] text-white/50 mt-0.5">Segurança clínica extrema através do estudo detalhado do seu mapa muscular.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#c5a059] uppercase tracking-wider font-sans">Materiais Importados</h4>
                    <p className="text-[11px] text-white/50 mt-0.5">O uso exclusivo das marcas mais renomadas e seguras do mercado mundial.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#c5a059] uppercase tracking-wider font-sans">Suporte Pós-Procedimento</h4>
                    <p className="text-[11px] text-white/50 mt-0.5">Acompanhamento próximo para garantir conforto e tranquilidade em sua evolução.</p>
                  </div>
                </div>

              </div>

              {/* Signature Block */}
              <div className="pt-6 flex flex-col items-start space-y-1">
                <span className="font-signature text-3xl md:text-4xl text-[#c5a059] tracking-widest block">
                  Aliny Freitas
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-white/40 block">
                  Dra. Aliny Freitas • CRBM 65549
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= RESULTS / PROVA SOCIAL FORTE (ANTES E DEPOIS) ================= */}
      <section id="resultados" className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-bold">
              GALERIA DE TRANSFORMAÇÕES
            </span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#f0f0f0] font-light mt-2">
              Resultados Reais & <span className="italic font-medium text-[#c5a059]">Elegância Visível</span>
            </h2>
            <p className="text-xs text-white/60 mt-3 max-w-lg mx-auto">
              Toque em qualquer imagem para conferir o refinamento tridimensional de cada caso em tela cheia.
            </p>
          </div>

          {/* Grid Layout of Before/After Photos - Extensible for future links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {IMAGES.provasSociais.map((src, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveLightboxIndex(idx)}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-black cursor-pointer shadow-lg hover:border-[#c5a059]/40 transition-all duration-300"
              >
                <img 
                  src={src} 
                  alt={`Caso Clínico ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold border border-white/10 px-3.5 py-1.5 rounded-full bg-[#0a0a0a]/90 backdrop-blur-sm">
                    Ampliar Caso
                  </span>
                </div>

                <div className="absolute bottom-2 left-2 z-10 bg-black/80 backdrop-blur px-2.5 py-1 rounded border border-white/5 text-[9px] uppercase tracking-widest text-[#c5a059]/90 font-medium">
                  Caso {idx + 1}
                </div>
              </div>
            ))}
          </div>

          {/* Warning disclaimer */}
          <div className="mt-8 text-center flex items-center justify-center gap-1.5 text-[10px] text-white/40">
            <HelpCircle className="w-3.5 h-3.5 text-[#c5a059]/60" />
            <span>Nota ética: Os resultados mostrados dependem do planejamento individual. Cada anatomia é única.</span>
          </div>

        </div>
      </section>

      {/* ================= POR QUE CONFIAR EM MIM ================= */}
      <section className="py-20 bg-black/10 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-bold">
              DIFERENCIAIS EXCLUSIVOS
            </span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#f0f0f0] font-light mt-2">
              Sua segurança é o <span className="italic font-medium text-[#c5a059]">nosso pilar</span> principal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#141414] border border-white/10 p-6 rounded-3xl relative group hover:border-[#c5a059]/30 transition-colors duration-300">
              <div className="w-10 h-10 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg text-[#c5a059] font-semibold tracking-wide uppercase mb-2">
                Biomolecular Integrada
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Uso de substâncias biocompatíveis importadas que respeitam a integridade do tecido celular e rejuvenescem sem artificialidade.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#141414] border border-white/10 p-6 rounded-3xl relative group hover:border-[#c5a059]/30 transition-colors duration-300">
              <div className="w-10 h-10 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] mb-4">
                <User className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg text-[#c5a059] font-semibold tracking-wide uppercase mb-2">
                Atendimento Solo VIP
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Cada segundo da consulta é dedicado exclusivamente a você. Não realizamos atendimentos industriais em massa.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#141414] border border-white/10 p-6 rounded-3xl relative group hover:border-[#c5a059]/30 transition-colors duration-300">
              <div className="w-10 h-10 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg text-[#c5a059] font-semibold tracking-wide uppercase mb-2">
                Pós-Venda Premium
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Suporte clínico ativo 24h pós-aplicação com orientações claras de evolução do tratamento para sua total tranquilidade.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= INTERMEDIATE OBJECTION BUSTER CTA ================= */}
      <section className="py-16 bg-black/40 border-b border-white/10 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h3 className="font-serif text-2xl md:text-3xl text-[#f0f0f0] tracking-wide leading-snug mb-4 italic">
            “Tenho medo de ficar com o rosto muito artificial.”
          </h3>
          <p className="text-xs md:text-sm text-white/75 max-w-xl mx-auto leading-relaxed mb-8 font-light">
            Esse é o principal receio de 95% das pacientes que chegam ao meu espaço. Por isso, utilizo o conceito de micro-dosagem progressiva: construímos sua simetria ideal em etapas seguras, sempre respeitando a sua essência.
          </p>
          
          <a
            href={EXPERT.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 py-4 px-8 rounded-2xl gold-gradient text-black font-bold text-xs uppercase tracking-widest shadow-[0_0_30px_rgba(197,160,89,0.3)] hover:scale-102 transition-all duration-300 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-black" />
            Tirar minhas dúvidas no WhatsApp
          </a>
        </div>
      </section>

      {/* ================= HARMONIZAÇÃO DE CORAÇÃO 💚 ================= */}
      <section id="destaques" className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-bold">
              HARMONIZAÇÃO DE 💚 (FEEDBACKS REAIS)
            </span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#f0f0f0] font-light mt-2">
              O que dizem sobre o <span className="italic font-medium text-[#c5a059]">Método Aliny Freitas</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMAGES.destaqueVerdes.map((src, idx) => (
              <div 
                key={idx}
                className="bg-[#141414] border border-white/10 rounded-3xl p-4 flex flex-col justify-between hover:border-[#c5a059]/30 transition-colors duration-300 shadow-md"
              >
                <div className="rounded-2xl overflow-hidden bg-black border border-white/5 aspect-[4/3] mb-4">
                  <img 
                    src={src} 
                    alt={`Feedback verde ${idx + 1}`} 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold justify-center">
                  <Heart className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
                  <span>Depoimento Carinhoso {idx + 1}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= HOW THE FIRST VISIT WORKS ================= */}
      <section className="py-20 bg-black/20 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-bold">
              DA CONEXÃO AO RESULTADO
            </span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#f0f0f0] font-light mt-2">
              Sua jornada de <span className="italic font-medium text-[#c5a059]">refinamento</span>
            </h2>
          </div>

          <div className="relative">
            {/* Connecting line on desktop */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/20 to-transparent -translate-y-1/2 hidden md:block" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              
              {/* Step 1 */}
              <div className="bg-[#141414] border border-white/10 p-6 rounded-3xl text-center flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold bg-[#c5a059]/10 border border-[#c5a059]/30 w-8 h-8 rounded-full flex items-center justify-center mb-4">
                  01
                </span>
                <h4 className="font-serif text-md text-[#c5a059] font-bold uppercase tracking-wider mb-2">
                  Primeiro Contato
                </h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Você inicia o papo via WhatsApp. Entendemos seus anseios e realizamos o pré-agendamento de forma amigável e sem burocracias.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-[#141414] border border-white/10 p-6 rounded-3xl text-center flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold bg-[#c5a059]/10 border border-[#c5a059]/30 w-8 h-8 rounded-full flex items-center justify-center mb-4">
                  02
                </span>
                <h4 className="font-serif text-md text-[#c5a059] font-bold uppercase tracking-wider mb-2">
                  Análise Facial 3D
                </h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  No consultório, realizamos um estudo avançado das suas proporções ósseas e musculares, avaliando simetria em repouso e movimento.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-[#141414] border border-white/10 p-6 rounded-3xl text-center flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold bg-[#c5a059]/10 border border-[#c5a059]/30 w-8 h-8 rounded-full flex items-center justify-center mb-4">
                  03
                </span>
                <h4 className="font-serif text-md text-[#c5a059] font-bold uppercase tracking-wider mb-2">
                  Aplicação & Suporte
                </h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Aplicação precisa do plano estruturado, focada no seu total conforto físico. Você sai com seu plano de cuidados personalizado e acompanhamento.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ================= CLINICAL SCENES / BASTIDORES ================= */}
      <section className="py-20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-bold">
                AMBIENTE SEGURO E PRIVATIVO
              </span>
              <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#f0f0f0] font-light">
                Bastidores de um <span className="italic font-medium text-[#c5a059]">atendimento de elite</span>
              </h2>
              <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light">
                Não somos uma clínica de rotatividade comum. Nosso espaço foi pensado de forma minimalista e elegante para conferir paz, discrição absoluta e atendimento personalizado do início ao fim com a Dra. Aliny Freitas.
              </p>
              
              <div className="flex items-center gap-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#c5a059]" />
                  <span className="text-xs uppercase tracking-widest text-white/80 font-medium">Tecnologia avançada</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#c5a059]" />
                  <span className="text-xs uppercase tracking-widest text-white/80 font-medium">Privacidade total</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black aspect-video">
                <img 
                  src={IMAGES.expertTertiary} 
                  alt="Dra. Aliny Freitas analisando procedimentos" 
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= GEOLOCATION MAP SECTION ================= */}
      <section id="endereco" className="py-20 bg-black/20 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-bold">
              ONDE NOS ENCONTRAR
            </span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#f0f0f0] font-light mt-2">
              Localização Privilegiada no <span className="italic font-medium text-[#c5a059]">Jardim dos Estados</span>
            </h2>
            <p className="text-xs text-white/60 mt-3">
              Fácil acesso, estacionamento privativo e o máximo de sigilo para a sua comodidade em Campo Grande.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Address Information Card */}
            <div className="lg:col-span-4 bg-[#141414] border border-white/10 rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059] mb-5">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl text-[#c5a059] font-bold uppercase tracking-wider mb-2">
                  Nosso Espaço
                </h3>
                <p className="text-xs text-white/70 leading-relaxed mb-4">
                  {EXPERT.address}
                </p>
                
                <div className="space-y-2 pt-2 text-[11px] text-white/65 border-t border-white/10">
                  <p className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#c5a059]" />
                    Atendimento somente com agendamento prévio
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#c5a059]" />
                    Estacionamento com manobrista cortesia
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#c5a059]" />
                    Segurança e discrição no check-in
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <a
                  href="https://maps.google.com/?q=Av.+Afonso+Pena,+4321+-+Jardim+dos+Estados,+Campo+Grande+-+MS"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center py-3.5 px-4 rounded-2xl border border-[#c5a059]/30 hover:border-[#c5a059] text-[#c5a059] hover:text-[#f0f0f0] font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Como Chegar pelo GPS
                </a>
              </div>
            </div>

            {/* Embedded Google Map Iframe for Clinical Location accuracy */}
            <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-white/10 shadow-lg min-h-[300px] bg-black">
              <iframe
                title="Localização Dra. Aliny Freitas"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3737.9350024765666!2d-54.6067756!3d-20.4632128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9486e624c965e8a5%3A0xe5f8664ecb9090b4!2sAv.%20Afonso%20Pena%2C%204321%20-%20Jardim%20dos%20Estados%2C%20Campo%20Grande%20-%20MS%2C%2079020-010!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                className="w-full h-full border-0 min-h-[300px] opacity-80 invert filter contrast-125 saturate-50"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>
      </section>

      {/* ================= FINAL DECISION CTA ================= */}
      <section id="contato" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black relative">
        <div className="absolute inset-0 bg-[#c5a059]/1 opacity-40 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          
          <span className="inline-block text-[#c5a059] text-[10px] uppercase tracking-[0.3em] font-semibold mb-3">
            SUA TRANSFORMAÇÃO COMEÇA HOJE
          </span>
          
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight text-[#f0f0f0] font-light leading-tight mb-4">
            Dê o primeiro passo rumo à sua <span className="italic font-medium text-[#c5a059]">melhor versão</span>.
          </h2>
          
          <p className="text-xs md:text-sm text-white/70 max-w-lg mx-auto mb-8 leading-relaxed">
            Agende hoje mesmo sua avaliação estratégica individualizada e sinta o acolhimento diferenciado do nosso método. Vagas estritamente limitadas para garantir exclusividade de atenção.
          </p>

          <div className="flex flex-col items-center justify-center space-y-4">
            <a
              href={EXPERT.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="py-4 px-10 rounded-2xl gold-gradient text-black font-bold text-xs md:text-sm tracking-widest uppercase shadow-[0_0_40px_rgba(197,160,89,0.35)] hover:scale-[1.02] active:scale-98 transition-all duration-300 flex items-center gap-3 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 text-black" />
              Agendar minha consulta gratuita no WhatsApp
            </a>
            <span className="text-[10px] text-white/40 uppercase tracking-widest block">
              Primeira consulta sem compromisso.
            </span>
          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black py-12 border-t border-white/10 text-center text-white/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          
          <div className="flex flex-col items-center justify-center space-y-1">
            <span className="font-signature text-4xl text-[#c5a059] tracking-widest">
              Aliny Freitas
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50 mt-1">
              {EXPERT.profession}
            </span>
          </div>

          <div className="h-px w-12 bg-[#c5a059]/20 mx-auto" />

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <a 
              href={EXPERT.instagramUrl} 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 rounded-full bg-[#141414] border border-white/10 hover:border-[#c5a059]/40 text-[#c5a059] hover:text-[#f0f0f0] transition-colors cursor-pointer"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href={EXPERT.whatsappUrl} 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 rounded-full bg-[#141414] border border-white/10 hover:border-[#c5a059]/40 text-[#c5a059] hover:text-[#f0f0f0] transition-colors cursor-pointer"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>

          <div className="text-[10px] uppercase tracking-widest space-y-1 text-white/30 font-light">
            <p>Jardim dos Estados, Campo Grande - MS</p>
            <p>© {new Date().getFullYear()} • Todos os direitos reservados.</p>
          </div>

        </div>
      </footer>

      {/* ================= BEFORE/AFTER PHOTO LIGHTBOX ================= */}
      <Lightbox 
        images={IMAGES.provasSociais}
        currentIndex={activeLightboxIndex}
        onClose={() => setActiveLightboxIndex(null)}
        onNavigate={(newIdx) => setActiveLightboxIndex(newIdx)}
      />

    </div>
  );
}
