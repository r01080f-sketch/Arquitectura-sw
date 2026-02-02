import React, { useState } from 'react';
import { detailedConceptsData } from '../data/detailedConcepts';

interface DetailedConceptCardProps {
  weekId: number;
}

const DetailedConceptCard: React.FC<DetailedConceptCardProps> = ({ weekId }) => {
  const weekContent = detailedConceptsData.find(w => w.weekId === weekId);
  const [activeConceptIndex, setActiveConceptIndex] = useState(0);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['explanation']));

  if (!weekContent) return null;

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const activeConcept = weekContent.detailedConcepts[activeConceptIndex];

  return (
    <div className="mt-6 space-y-6">
      {/* Introducción de la Semana */}
      <div className="bg-gradient-to-r from-blue-900/40 to-cyan-900/40 rounded-xl p-6 border border-blue-500/30 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-2xl animate-pulse">
            📚
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Introducción</h3>
            <p className="text-blue-300 text-sm">Visión general de la semana</p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed">{weekContent.introduction}</p>
        
        {/* Objetivos de Aprendizaje */}
        <div className="mt-4 p-4 bg-blue-950/50 rounded-lg border border-blue-500/20">
          <h4 className="text-cyan-400 font-semibold mb-3 flex items-center gap-2">
            <span className="text-xl">🎯</span> Objetivos de Aprendizaje
          </h4>
          <ul className="space-y-2">
            {weekContent.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-300">
                <span className="text-cyan-400 mt-1">▸</span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Selector de Conceptos */}
      <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700/50">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-2xl">🧠</span> Conceptos Detallados
        </h3>
        <div className="flex flex-wrap gap-2">
          {weekContent.detailedConcepts.map((concept, idx) => (
            <button
              key={idx}
              onClick={() => setActiveConceptIndex(idx)}
              className={`px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium ${
                activeConceptIndex === idx
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30 scale-105'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              {idx + 1}. {concept.title}
            </button>
          ))}
        </div>
      </div>

      {/* Concepto Activo Detallado */}
      {activeConcept && (
        <div className="bg-gradient-to-br from-gray-900/80 to-blue-950/80 rounded-xl border border-blue-500/30 overflow-hidden animate-fadeIn">
          {/* Header del Concepto */}
          <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-6 border-b border-blue-500/20">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                  <span className="text-3xl animate-bounce-slow">💡</span>
                  {activeConcept.title}
                </h3>
                <p className="text-cyan-300 text-lg font-medium italic">
                  "{activeConcept.definition}"
                </p>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-blue-500/20 px-4 py-2 rounded-lg">
                <span className="text-blue-300">Concepto</span>
                <span className="text-white font-bold">{activeConceptIndex + 1}/{weekContent.detailedConcepts.length}</span>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Explicación Detallada */}
            <CollapsibleSection
              title="Explicación Detallada"
              icon="📖"
              isExpanded={expandedSections.has('explanation')}
              onToggle={() => toggleSection('explanation')}
            >
              <p className="text-gray-300 leading-relaxed text-lg">{activeConcept.explanation}</p>
            </CollapsibleSection>

            {/* Características */}
            <CollapsibleSection
              title="Características Principales"
              icon="✨"
              isExpanded={expandedSections.has('characteristics')}
              onToggle={() => toggleSection('characteristics')}
            >
              <div className="grid md:grid-cols-2 gap-3">
                {activeConcept.characteristics.map((char, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-blue-900/30 rounded-lg border border-blue-500/20">
                    <span className="text-cyan-400 text-xl">◆</span>
                    <span className="text-gray-300">{char}</span>
                  </div>
                ))}
              </div>
            </CollapsibleSection>

            {/* Ventajas y Desventajas */}
            <div className="grid md:grid-cols-2 gap-4">
              <CollapsibleSection
                title="Ventajas"
                icon="✅"
                isExpanded={expandedSections.has('advantages')}
                onToggle={() => toggleSection('advantages')}
                className="bg-green-900/20 border-green-500/30"
              >
                <ul className="space-y-2">
                  {activeConcept.advantages.map((adv, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-green-400">✓</span>
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>

              <CollapsibleSection
                title="Desventajas"
                icon="⚠️"
                isExpanded={expandedSections.has('disadvantages')}
                onToggle={() => toggleSection('disadvantages')}
                className="bg-amber-900/20 border-amber-500/30"
              >
                <ul className="space-y-2">
                  {activeConcept.disadvantages.map((dis, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-amber-400">!</span>
                      <span>{dis}</span>
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>
            </div>

            {/* Aplicación en el Mundo Real */}
            <CollapsibleSection
              title="Aplicación en el Mundo Real"
              icon="🌍"
              isExpanded={expandedSections.has('realWorld')}
              onToggle={() => toggleSection('realWorld')}
              className="bg-purple-900/20 border-purple-500/30"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl animate-float">🏢</div>
                <p className="text-gray-300 leading-relaxed">{activeConcept.realWorldApplication}</p>
              </div>
            </CollapsibleSection>

            {/* Ejemplo de Código */}
            {activeConcept.codeExample && (
              <CollapsibleSection
                title="Ejemplo de Código"
                icon="💻"
                isExpanded={expandedSections.has('code')}
                onToggle={() => toggleSection('code')}
                className="bg-gray-800/50 border-gray-600/30"
              >
                <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm">
                  <code className="text-green-400 font-mono whitespace-pre-wrap">
                    {activeConcept.codeExample}
                  </code>
                </pre>
              </CollapsibleSection>
            )}

            {/* Diagrama */}
            {activeConcept.diagram && (
              <CollapsibleSection
                title="Diagrama Conceptual"
                icon="📊"
                isExpanded={expandedSections.has('diagram')}
                onToggle={() => toggleSection('diagram')}
                className="bg-indigo-900/20 border-indigo-500/30"
              >
                <pre className="bg-gray-950 rounded-lg p-4 overflow-x-auto text-sm font-mono text-cyan-300">
                  {activeConcept.diagram}
                </pre>
              </CollapsibleSection>
            )}

            {/* Mejores Prácticas y Errores Comunes */}
            <div className="grid md:grid-cols-2 gap-4">
              <CollapsibleSection
                title="Mejores Prácticas"
                icon="🏆"
                isExpanded={expandedSections.has('bestPractices')}
                onToggle={() => toggleSection('bestPractices')}
                className="bg-blue-900/20 border-blue-500/30"
              >
                <ul className="space-y-2">
                  {activeConcept.bestPractices.map((practice, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-blue-400">★</span>
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>

              <CollapsibleSection
                title="Errores Comunes"
                icon="🚫"
                isExpanded={expandedSections.has('mistakes')}
                onToggle={() => toggleSection('mistakes')}
                className="bg-red-900/20 border-red-500/30"
              >
                <ul className="space-y-2">
                  {activeConcept.commonMistakes.map((mistake, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-red-400">✗</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </CollapsibleSection>
            </div>

            {/* Conceptos Relacionados */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-700/50">
              <span className="text-gray-400 mr-2">Conceptos relacionados:</span>
              {activeConcept.relatedConcepts.map((concept, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 rounded-full text-cyan-300 text-sm border border-cyan-500/30"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Ejercicio Práctico */}
      {weekContent.practicalExercise && (
        <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 rounded-xl p-6 border border-emerald-500/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center text-2xl">
              🛠️
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{weekContent.practicalExercise.title}</h3>
              <p className="text-emerald-300 text-sm">Ejercicio Práctico</p>
            </div>
          </div>
          <p className="text-gray-300 mb-4">{weekContent.practicalExercise.description}</p>
          
          <div className="bg-gray-900/50 rounded-lg p-4 mb-4">
            <h4 className="text-emerald-400 font-semibold mb-3">Pasos a seguir:</h4>
            <ol className="space-y-2">
              {weekContent.practicalExercise.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/30 text-emerald-300 flex items-center justify-center text-sm font-bold">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          
          <div className="p-4 bg-emerald-950/50 rounded-lg border border-emerald-500/20">
            <h4 className="text-emerald-400 font-semibold mb-2 flex items-center gap-2">
              <span>🎯</span> Resultado Esperado
            </h4>
            <p className="text-gray-300">{weekContent.practicalExercise.expectedOutcome}</p>
          </div>
        </div>
      )}

      {/* Resumen */}
      <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 rounded-xl p-6 border border-blue-500/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-400 flex items-center justify-center text-2xl">
            📝
          </div>
          <h3 className="text-xl font-bold text-white">Resumen de la Semana</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">{weekContent.summary}</p>
      </div>

      {/* Preguntas de Revisión */}
      {weekContent.reviewQuestions && weekContent.reviewQuestions.length > 0 && (
        <div className="bg-gradient-to-r from-amber-900/30 to-orange-900/30 rounded-xl p-6 border border-amber-500/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center text-2xl">
              ❓
            </div>
            <h3 className="text-xl font-bold text-white">Preguntas de Revisión</h3>
          </div>
          <ul className="space-y-3">
            {weekContent.reviewQuestions.map((question, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-lg">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-500/30 text-amber-300 flex items-center justify-center font-bold">
                  {idx + 1}
                </span>
                <span className="text-gray-300">{question}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

// Componente auxiliar para secciones colapsables
interface CollapsibleSectionProps {
  title: string;
  icon: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  className?: string;
}

const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  title,
  icon,
  isExpanded,
  onToggle,
  children,
  className = ''
}) => {
  return (
    <div className={`rounded-xl border overflow-hidden transition-all duration-300 ${className || 'bg-gray-800/30 border-gray-700/30'}`}>
      <button
        onClick={onToggle}
        className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <span className="text-lg font-semibold text-white">{title}</span>
        </div>
        <svg
          className={`w-6 h-6 text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`transition-all duration-300 overflow-hidden ${
          isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 pb-5">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DetailedConceptCard;
