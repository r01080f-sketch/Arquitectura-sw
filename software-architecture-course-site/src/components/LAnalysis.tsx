import { useState, useEffect } from 'react';

interface LAnalysisProps {
  weekId: number;
  title: string;
  analysis: {
    observation: string;
    hypothesis: string;
    deduction: string;
    evidence: string[];
    conclusion: string;
    lQuote: string;
  };
  unitColor?: string;
}

export function LAnalysis({ weekId, title, analysis }: LAnalysisProps) {
  const [isRevealed, setIsRevealed] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [currentSection, setCurrentSection] = useState(0);
  
  const sections = [
    { icon: '👁️', title: 'Observación Inicial', content: analysis.observation, color: 'from-blue-500 to-cyan-500' },
    { icon: '🧠', title: 'Hipótesis', content: analysis.hypothesis, color: 'from-purple-500 to-pink-500' },
    { icon: '🔍', title: 'Deducción Lógica', content: analysis.deduction, color: 'from-amber-500 to-orange-500' },
    { icon: '📊', title: 'Evidencia', content: analysis.evidence.join(' | '), color: 'from-emerald-500 to-teal-500' },
    { icon: '✅', title: 'Conclusión', content: analysis.conclusion, color: 'from-rose-500 to-red-500' },
  ];

  useEffect(() => {
    if (isRevealed && typedText.length < analysis.lQuote.length) {
      const timeout = setTimeout(() => {
        setTypedText(analysis.lQuote.slice(0, typedText.length + 1));
      }, 30);
      return () => clearTimeout(timeout);
    }
  }, [isRevealed, typedText, analysis.lQuote]);

  return (
    <div className="relative mt-6 overflow-hidden">
      {/* L's Analysis Header - Always visible */}
      <button
        onClick={() => {
          setIsRevealed(!isRevealed);
          if (!isRevealed) {
            setTypedText('');
            setCurrentSection(0);
          }
        }}
        className={`w-full group relative p-6 rounded-2xl border transition-all duration-500 ${
          isRevealed 
            ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-red-500/50' 
            : 'bg-gradient-to-br from-slate-900/50 to-slate-800/30 border-white/10 hover:border-red-500/30'
        }`}
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10 overflow-hidden rounded-2xl">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(239, 68, 68, 0.1) 10px,
              rgba(239, 68, 68, 0.1) 20px
            )`
          }} />
        </div>

        {/* Glowing effect */}
        <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 rounded-2xl blur-lg opacity-30 animate-pulse" />
        </div>

        <div className="relative flex items-center gap-4">
          {/* L Avatar */}
          <div className={`relative flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-black flex items-center justify-center border-2 transition-all duration-500 ${
            isRevealed ? 'border-red-500 shadow-lg shadow-red-500/30' : 'border-gray-600 group-hover:border-red-400'
          }`}>
            <span className="text-3xl font-black text-white" style={{ fontFamily: 'serif' }}>L</span>
            {/* Thinking animation */}
            {isRevealed && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping" />
            )}
          </div>

          <div className="flex-1 text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                ANÁLISIS CONFIDENCIAL
              </span>
              <span className="text-gray-500 text-xs">Semana {weekId}</span>
            </div>
            <h3 className={`text-lg font-bold transition-colors ${
              isRevealed ? 'text-red-400' : 'text-white group-hover:text-red-300'
            }`}>
              🔎 Análisis Estilo L: {title}
            </h3>
            <p className="text-gray-400 text-sm mt-1">
              {isRevealed ? 'Deducción en progreso...' : 'Haz clic para revelar el análisis deductivo'}
            </p>
          </div>

          {/* Reveal indicator */}
          <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
            isRevealed 
              ? 'bg-red-500 text-white rotate-180' 
              : 'bg-white/10 text-gray-400 group-hover:bg-red-500/20 group-hover:text-red-400'
          }`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </button>

      {/* L's Analysis Content */}
      <div className={`transition-all duration-700 ease-in-out overflow-hidden ${
        isRevealed ? 'max-h-[3000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
      }`}>
        {/* L's Quote - Typewriter effect */}
        <div className="relative p-6 rounded-2xl bg-gradient-to-r from-black via-gray-900 to-black border border-gray-700 mb-6">
          <div className="absolute top-4 left-4 text-6xl text-red-500/20 font-serif">"</div>
          <div className="relative pl-8 pr-4">
            <p className="text-gray-300 text-lg italic leading-relaxed min-h-[60px]">
              {typedText}
              <span className="inline-block w-0.5 h-5 bg-red-500 ml-1 animate-pulse" />
            </p>
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-700">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center">
                <span className="text-sm font-bold text-white" style={{ fontFamily: 'serif' }}>L</span>
              </div>
              <span className="text-gray-500 text-sm">— L, sobre {title}</span>
            </div>
          </div>
        </div>

        {/* Analysis Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-xl transition-all duration-500 ${
                currentSection >= index ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onAnimationEnd={() => {
                if (currentSection < sections.length - 1) {
                  setTimeout(() => setCurrentSection(c => c + 1), 300);
                }
              }}
            >
              <div className={`p-5 bg-gradient-to-r ${section.color} bg-opacity-10 border border-white/10`}
                style={{ background: `linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(30,30,40,0.9) 100%)` }}
              >
                {/* Section header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${section.color} flex items-center justify-center`}>
                    <span className="text-xl">{section.icon}</span>
                  </div>
                  <h4 className={`font-bold text-transparent bg-clip-text bg-gradient-to-r ${section.color}`}>
                    {section.title}
                  </h4>
                  {/* Progress indicator */}
                  <div className="flex-1 flex justify-end">
                    <span className="text-xs text-gray-500">{index + 1}/{sections.length}</span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="pl-13 ml-5 border-l-2 border-gray-700/50 pl-4">
                  {index === 3 ? (
                    // Evidence section with special formatting
                    <div className="space-y-2">
                      {analysis.evidence.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                          <span className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r ${section.color} flex items-center justify-center text-xs font-bold text-white`}>
                            {i + 1}
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-300 text-sm leading-relaxed">{section.content}</p>
                  )}
                </div>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${section.color} opacity-5 rounded-bl-full`} />
              </div>
            </div>
          ))}
        </div>

        {/* Final L Note */}
        <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-red-900/20 to-orange-900/10 border border-red-500/20">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
              <span className="text-lg">🍰</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm italic">
                "El pensamiento lógico es la clave para resolver cualquier problema de arquitectura de software. 
                Al igual que en un caso difícil, debemos examinar cada componente, cada conexión, cada decisión... 
                hasta que la verdad emerja por sí sola."
              </p>
              <p className="text-red-400 text-xs mt-2 font-medium">— Filosofía aplicada al análisis arquitectónico</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
