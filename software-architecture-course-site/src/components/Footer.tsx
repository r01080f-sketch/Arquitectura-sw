export function Footer() {
  return (
    <footer className="relative py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">AS</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Arquitectura de Software</h3>
                <p className="text-gray-500 text-sm">Curso Completo</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Un curso intensivo de 16 semanas diseñado para dominar los principios, 
              patrones y frameworks esenciales en arquitectura de software moderna.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Unidades</h4>
            <ul className="space-y-2">
              {[
                { id: 1, title: 'Fundamentos de Arquitectura', icon: '🏗️' },
                { id: 2, title: 'POO en Arquitectura', icon: '🎯' },
                { id: 3, title: 'Comunicación entre Arquitecturas', icon: '🔗' },
                { id: 4, title: 'Frameworks Arquitectónicos', icon: '⚡' },
              ].map((unit) => (
                <li key={unit.id}>
                  <a 
                    href={`#unit-${unit.id}`}
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    <span>{unit.icon}</span>
                    {unit.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Recursos Principales</h4>
            <ul className="space-y-2">
              {[
                { title: 'SEI - Carnegie Mellon', url: 'https://sei.cmu.edu/' },
                { title: 'Martin Fowler Blog', url: 'https://martinfowler.com/' },
                { title: 'Refactoring Guru', url: 'https://refactoring.guru/' },
                { title: 'TOGAF Standard', url: 'https://www.opengroup.org/togaf' },
              ].map((resource, i) => (
                <li key={i}>
                  <a 
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm group"
                  >
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {resource.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Arquitectura de Software. Diseñado con 💙 para desarrolladores.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm">Chambea por amor a la chamba 🔥</span>
          </div>
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
    </footer>
  );
}
