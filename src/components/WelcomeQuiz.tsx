import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, MessageSquare, ShieldCheck, CheckCircle2, ChevronRight, RefreshCw, Volume2, VolumeX, Eye } from 'lucide-react';

interface QuizProps {
  onClose: () => void;
  whatsappUrl: string;
}

interface Question {
  id: number;
  questionText: string;
  options: string[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    questionText: "Qual área do seu rosto você gostaria de realçar ou harmonizar?",
    options: [
      "Lábios (Volume, hidratação ou contorno)",
      "Malar e Maçãs do rosto (Efeito blush/lifting)",
      "Olheiras (Aparência de cansaço ou profundidade)",
      "Mandíbula e Contorno (Definição e queixo)",
      "Rugas e Linhas de Expressão (Testa/olhos)"
    ]
  },
  {
    id: 2,
    questionText: "Qual é o seu principal objetivo com o procedimento?",
    options: [
      "Resultado extremamente natural e sutil",
      "Definição marcante e contornos destacados",
      "Rejuvenescimento geral e firmeza de pele",
      "Prevenção dos primeiros sinais da idade"
    ]
  },
  {
    id: 3,
    questionText: "Você já realizou algum procedimento injetável antes?",
    options: [
      "Sim, e amei os resultados",
      "Sim, mas não tive o resultado ideal",
      "Não, seria a minha primeira experiência"
    ]
  },
  {
    id: 4,
    questionText: "Quando você gostaria de realizar a sua transformação?",
    options: [
      "O quanto antes (este mês)",
      "Nos próximos 2 a 3 meses",
      "Estou pesquisando profissionais de autoridade"
    ]
  }
];

export default function WelcomeQuiz({ onClose, whatsappUrl }: QuizProps) {
  // Modes: 'welcome' | 'quiz' | 'analyzing' | 'result'
  const [mode, setMode] = useState<'welcome' | 'quiz' | 'analyzing' | 'result'>('welcome');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Analisando suas respostas...");

  // Prevent background scrolling on mount
  useEffect(() => {
    const originalBodyOverflow = document.body.style.overflow;
    const originalBodyPosition = document.body.style.position;
    const originalBodyWidth = document.body.style.width;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'relative';
    document.body.style.width = '100%';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.position = originalBodyPosition;
      document.body.style.width = originalBodyWidth;
      document.documentElement.style.overflow = originalHtmlOverflow;
    };
  }, []);

  // Floating Hero image paths
  const imgHero = "https://i.imgur.com/hdjj6lb.png"; // Chest up expert photo
  const imgBehind = "https://i.imgur.com/Ee4frZX.png"; // Secondary elegant photo

  // Sound effects or status text transitions for the loader
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (mode === 'analyzing') {
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += 2.5;
        setProgress(Math.min(currentProgress, 100));
        
        // Dynamic loading labels
        if (currentProgress < 30) {
          setLoadingText("Cruzando informações do seu perfil...");
        } else if (currentProgress < 60) {
          setLoadingText("Avaliando compatibilidade com o Método Dra. Aliny Freitas...");
        } else if (currentProgress < 85) {
          setLoadingText("Buscando agenda exclusiva para perfil compatível...");
        } else {
          setLoadingText("Tudo pronto! Perfil analisado.");
        }

        if (currentProgress >= 100) {
          clearInterval(interval);
          setMode('result');
        }
      }, 80);
      return () => clearInterval(interval);
    }
  }, [mode]);

  const handleStartQuiz = () => {
    setMode('quiz');
    setCurrentQuestionIdx(0);
    setAnswers({});
  };

  const handleAnswerSelect = (option: string) => {
    const updatedAnswers = { ...answers, [QUESTIONS[currentQuestionIdx].id]: option };
    setAnswers(updatedAnswers);

    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setMode('analyzing');
    }
  };

  const handleBackQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(prev => prev - 1);
    } else {
      setMode('welcome');
    }
  };

  // Compose the custom WhatsApp URL based on the answers
  const getCustomWhatsappLink = () => {
    const q1 = answers[1] || "";
    const q2 = answers[2] || "";
    const q3 = answers[3] || "";
    const q4 = answers[4] || "";

    const message = `Olá, Dra. Aliny Freitas! Acabei de concluir meu Quiz de Compatibilidade no site:\n\n` +
      `🌸 *Área de interesse:* ${q1}\n` +
      `✨ *Objetivo principal:* ${q2}\n` +
      `💆‍♀️ *Procedimento anterior:* ${q3}\n` +
      `📅 *Previsão para realizar:* ${q4}\n\n` +
      `*Resultado:* Perfil Compatível (Paciente Ideal). Gostaria de agendar minha consulta exclusiva!`;

    const encodedMessage = encodeURIComponent(message);
    return `https://api.whatsapp.com/send/?phone=67992019994&text=${encodedMessage}&type=phone_number&app_absent=0`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-[#0a0a0a]/95 flex items-center justify-center p-4 select-none">
      
      {/* Background ambient lighting */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-[#c5a059]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#c5a059]/5 blur-[100px] pointer-events-none" />

      {/* Main Container - Highly Compact and optimized for Mobile */}
      <div className="w-full max-w-[375px] bg-[#141414] border border-white/10 rounded-2xl p-4 sm:p-5 shadow-[0_0_80px_rgba(197,160,89,0.12)] relative overflow-hidden flex flex-col justify-between my-auto">
        
        {/* Constant Header - Hero Name and floating portrait */}
        <div className="text-center mb-3.5 border-b border-white/10 pb-3 relative">
          <h2 className="font-serif text-lg tracking-widest text-[#c5a059] uppercase font-bold">
            DRA. ALINY FREITAS
          </h2>
          <p className="text-[9px] uppercase tracking-[0.18em] text-white/40 mt-0.5">
            Harmonização Facial • CRBM 65549
          </p>

          {/* Floating Frame with Expert Photo - Always visible in quiz */}
          <div className="flex justify-center mt-2.5">
            <div className="relative w-14 h-14 rounded-full p-[1px] bg-gradient-to-tr from-[#c5a059]/40 to-[#c5a059] shadow-lg overflow-hidden">
              <div className="w-full h-full rounded-full overflow-hidden bg-black">
                <img 
                  src={imgHero} 
                  alt="Dra. Aliny Freitas" 
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= WELCOME SCREEN ================= */}
        {mode === 'welcome' && (
          <div className="flex flex-col flex-1 justify-center py-1 animate-fadeIn">
            <h3 className="font-serif text-base text-center text-[#f0f0f0] leading-relaxed mb-2.5 italic">
              Descubra se o método de <span className="text-[#c5a059]">Beleza Natural Integrada</span> é ideal para você.
            </h3>
            
            <p className="text-[11px] text-white/60 text-center mb-4.5 leading-relaxed">
              Antes de acessar o site principal, faça uma rápida autoavaliação profissional de 1 minuto para receber um direcionamento de compatibilidade exclusivo.
            </p>

            <div className="space-y-2">
              {/* PRIMARY CTA: Quiz */}
              <button
                onClick={handleStartQuiz}
                className="w-full py-3 px-4 rounded-xl gold-gradient text-black font-bold text-xs tracking-wider uppercase shadow-[0_0_30px_rgba(197,160,89,0.25)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                <Sparkles className="w-4 h-4 text-black" />
                Fazer Avaliação Gratuita
                <ArrowRight className="w-4 h-4 text-black" />
              </button>

              {/* SECONDARY CTA: Direct Site */}
              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#c5a059] text-[#f0f0f0] hover:text-[#c5a059] font-semibold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Acessar o Site Direto
              </button>

              {/* THIRD CTA: Direct WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/40 border border-emerald-500/20 hover:border-emerald-500/50 text-emerald-300 font-semibold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                Falar com a Dra no WhatsApp
              </a>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-[9px] text-white/40">
              <ShieldCheck className="w-3 h-3 text-[#c5a059]" />
              Avaliação 100% segura e sigilosa.
            </div>
          </div>
        )}

        {/* ================= ACTIVE QUIZ SCREEN ================= */}
        {mode === 'quiz' && (
          <div className="flex flex-col flex-1 animate-fadeIn">
            {/* Progress bar */}
            <div className="mb-3">
              <div className="flex justify-between items-center text-[9px] text-white/40 uppercase tracking-widest mb-1">
                <span>Pergunta {currentQuestionIdx + 1} de {QUESTIONS.length}</span>
                <span>{Math.round(((currentQuestionIdx + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#c5a059] rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIdx + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex-1 py-1">
              <h4 className="font-serif text-base text-[#f0f0f0] font-medium leading-snug mb-3.5 text-center italic">
                {QUESTIONS[currentQuestionIdx].questionText}
              </h4>

              {/* Options list */}
              <div className="space-y-2">
                {QUESTIONS[currentQuestionIdx].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(option)}
                    className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#c5a059] hover:bg-[#c5a059]/10 text-xs text-[#f0f0f0] hover:text-[#c5a059] transition-all duration-200 flex items-center justify-between cursor-pointer group active:scale-[0.99]"
                  >
                    <span className="flex-1 pr-2">{option}</span>
                    <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-[#c5a059] shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            {/* Back button */}
            <div className="mt-3.5 pt-2.5 border-t border-white/10 flex justify-start">
              <button
                onClick={handleBackQuestion}
                className="text-[9px] uppercase tracking-wider text-white/40 hover:text-[#c5a059] transition-all cursor-pointer"
              >
                ← Voltar
              </button>
            </div>
          </div>
        )}

        {/* ================= ANALYZING SCREEN ================= */}
        {mode === 'analyzing' && (
          <div className="flex flex-col flex-1 items-center justify-center py-4 text-center animate-fadeIn">
            <RefreshCw className="w-8 h-8 text-[#c5a059] animate-spin mb-3" />
            <p className="text-xs font-semibold tracking-wide text-[#c5a059] uppercase mb-1">
              Analisando perfil
            </p>
            <p className="text-[11px] text-[#f0f0f0]/70 min-h-6 mb-4 px-3 font-serif italic">
              "{loadingText}"
            </p>

            <div className="w-full max-w-xs bg-white/5 h-1 rounded-full overflow-hidden mb-2.5">
              <div 
                className="h-full gold-gradient rounded-full transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[9px] tracking-widest text-white/40 uppercase">
              {Math.round(progress)}% Processado
            </span>
          </div>
        )}

        {/* ================= PERSUASIVE RESULT SCREEN ================= */}
        {mode === 'result' && (
          <div className="flex flex-col flex-1 animate-fadeIn text-center">
            
            {/* Match Badge */}
            <div className="mb-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-[9px] uppercase tracking-widest font-bold">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Perfil Compatível • Paciente Ideal
              </span>
            </div>

            {/* Result Header */}
            <h3 className="font-serif text-lg font-bold tracking-tight text-[#c5a059] leading-snug mb-1.5 italic">
              Você é a Paciente ideal.
            </h3>

            {/* Result Description */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 mb-3 text-left">
              <p className="text-[11px] text-[#f0f0f0]/90 leading-relaxed font-sans">
                "Com base nas suas respostas, o Método da <span className="text-[#c5a059] font-semibold">Dra. Aliny Freitas</span> consegue entregar exatamente a naturalidade e segurança que você procura."
              </p>
            </div>

            {/* Micro warning */}
            <p className="text-[9px] text-white/50 mb-3 leading-normal">
              Seu perfil se qualifica para uma consulta estratégica e individualizada com foco em elegância estética sem excessos.
            </p>

            {/* Three Mandatory Buttons */}
            <div className="space-y-1.5">
              
              {/* Button 1: Enviar minha avaliação a DRA */}
              <a
                href={getCustomWhatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-3 rounded-xl gold-gradient text-black font-bold text-[11px] uppercase tracking-wider shadow-[0_0_20px_rgba(197,160,89,0.2)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                <Sparkles className="w-3.5 h-3.5 text-black" />
                1- Enviar minha avaliação à Dra
              </a>

              {/* Button 2: CHAMAR NO WHATSAPP SEM COMPROMISSO */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 hover:border-emerald-500/50 text-emerald-300 font-semibold text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                2- Chamar no WhatsApp sem Compromisso
              </a>

              {/* Button 3: NÃO ENVIAR E CONTINUAR NO SITE */}
              <button
                onClick={onClose}
                className="w-full py-2.5 px-3 rounded-xl bg-transparent border border-white/10 hover:border-[#c5a059] text-white/70 hover:text-white font-semibold text-[11px] uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                3- Não enviar e continuar no site
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
