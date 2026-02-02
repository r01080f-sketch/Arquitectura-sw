import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { UnitSection } from './components/UnitSection';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { courseData } from './data/courseData';

export function App() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Animated particle background */}
      <ParticleBackground />
      
      {/* Fixed header */}
      <Header />
      
      {/* Main content */}
      <main className="relative z-10">
        {/* Hero section */}
        <Hero />
        
        {/* Course content */}
        <div className="max-w-6xl mx-auto px-6 pb-20">
          {/* Section divider */}
          <div className="relative py-16">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-6 py-3 bg-slate-950 text-gray-400 text-sm font-medium rounded-full border border-white/10 backdrop-blur-xl">
                📖 Contenido del Curso
              </span>
            </div>
          </div>

          {/* Units */}
          {courseData.map((unit) => (
            <UnitSection key={unit.id} unit={unit} />
          ))}
        </div>
      </main>
      
      {/* Footer */}
      <Footer />

      {/* Floating scroll to top button */}
      <ScrollToTop />
    </div>
  );
}

function ScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 hover:scale-110 hover:shadow-xl transition-all duration-300 group"
    >
      <svg 
        className="w-6 h-6 group-hover:-translate-y-1 transition-transform" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}
