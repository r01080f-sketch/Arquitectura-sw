import { useState, useEffect } from 'react';
import { courseData } from '../data/courseData';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeUnit, setActiveUnit] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active unit
      const units = courseData.map((_, i) => document.getElementById(`unit-${i + 1}`));
      const scrollPosition = window.scrollY + 200;

      for (let i = units.length - 1; i >= 0; i--) {
        const unit = units[i];
        if (unit && unit.offsetTop <= scrollPosition) {
          setActiveUnit(i + 1);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToUnit = (unitId: number) => {
    const element = document.getElementById(`unit-${unitId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-slate-900/80 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300">
            <span className="text-2xl font-bold text-white relative z-10">AS</span>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {/* Animated ring */}
            <div className="absolute inset-0 border-2 border-white/30 rounded-xl animate-ping opacity-0 group-hover:opacity-50" />
          </div>
          <div className={`transition-all duration-300 ${scrolled ? 'opacity-0 w-0' : 'opacity-100'}`}>
            <h1 className="text-white font-bold text-lg whitespace-nowrap">Arquitectura de Software</h1>
            <p className="text-blue-400 text-xs">Curso Completo • 16 Semanas</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {courseData.map((unit) => (
            <button
              key={unit.id}
              onClick={() => scrollToUnit(unit.id)}
              className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 group ${
                activeUnit === unit.id
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {/* Active indicator */}
              {activeUnit === unit.id && (
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${unit.color} opacity-80`} />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span className="text-lg">{unit.icon}</span>
                <span className={scrolled ? 'hidden lg:inline' : ''}>Unidad {unit.id}</span>
              </span>
              {/* Hover effect */}
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${unit.color} opacity-0 group-hover:opacity-30 transition-opacity duration-300`} />
            </button>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button className="md:hidden w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
