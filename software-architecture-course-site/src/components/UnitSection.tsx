import { useState, useRef, useEffect } from 'react';
import type { Unit } from '../data/courseData';
import { WeekCard } from './WeekCard';

interface UnitSectionProps {
  unit: Unit;
}

export function UnitSection({ unit }: UnitSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={`unit-${unit.id}`}
      className={`relative py-16 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
    >
      {/* Unit Header */}
      <div className="relative mb-12">
        {/* Decorative background */}
        <div className={`absolute inset-0 bg-gradient-to-r ${unit.color} opacity-10 blur-3xl -z-10 rounded-3xl`} />
        
        <div 
          className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 cursor-pointer group hover:border-white/20 transition-all duration-300"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {/* Animated border */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-r ${unit.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
            <div 
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
              style={{
                animation: 'shimmer 3s infinite',
              }}
            />
          </div>

          <div className="flex items-center gap-6">
            {/* Icon with 3D effect */}
            <div className={`relative flex-shrink-0 w-24 h-24 rounded-2xl bg-gradient-to-br ${unit.color} flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
              <span className="text-5xl filter drop-shadow-lg">{unit.icon}</span>
              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${unit.color} blur-xl opacity-50 -z-10`} />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${unit.color} text-white`}>
                  {unit.title}
                </span>
                <span className="text-gray-500 text-sm">
                  Semanas {unit.weeks[0].id} - {unit.weeks[unit.weeks.length - 1].id}
                </span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                {unit.subtitle}
              </h2>
              <p className="text-gray-400">
                {unit.weeks.length} semanas de contenido intensivo
              </p>
            </div>

            {/* Expand indicator */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center transition-all duration-500 ${isExpanded ? 'rotate-180 bg-blue-500' : 'group-hover:bg-white/20'}`}>
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6 relative h-2 rounded-full bg-white/10 overflow-hidden">
            <div 
              className={`absolute inset-y-0 left-0 bg-gradient-to-r ${unit.color} transition-all duration-1000 ease-out rounded-full`}
              style={{ 
                width: isVisible ? '100%' : '0%',
                transitionDelay: '500ms'
              }}
            />
            <div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              style={{
                animation: 'shimmer 2s infinite',
              }}
            />
          </div>
        </div>
      </div>

      {/* Weeks Grid */}
      <div className={`grid gap-6 transition-all duration-700 ${isExpanded ? 'opacity-100 max-h-[5000px]' : 'opacity-0 max-h-0 overflow-hidden'}`}>
        {unit.weeks.map((week, index) => (
          <WeekCard 
            key={week.id} 
            week={week} 
            unitColor={unit.color}
            index={index}
          />
        ))}
      </div>

      {/* Collapsed preview */}
      {!isExpanded && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {unit.weeks.map((week, index) => (
            <div
              key={week.id}
              className={`p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 cursor-pointer transition-all duration-300 group`}
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setIsExpanded(true)}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${unit.color} flex items-center justify-center text-white text-sm font-bold group-hover:scale-110 transition-transform`}>
                  {week.id}
                </div>
                <span className="text-white font-medium text-sm">Semana {week.id}</span>
              </div>
              <p className="text-gray-400 text-xs line-clamp-2">{week.title}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
