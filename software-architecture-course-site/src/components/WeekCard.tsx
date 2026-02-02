import { useState } from 'react';
import type { Week } from '../data/courseData';
import { LAnalysis } from './LAnalysis';
import { lAnalysisData } from '../data/lAnalysisData';
import DetailedConceptCard from './DetailedConceptCard';

interface WeekCardProps {
  week: Week;
  unitColor: string;
  index: number;
}

export function WeekCard({ week, unitColor, index }: WeekCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'concepts' | 'examples' | 'resources'>('concepts');

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/30 transition-all duration-500"
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Glowing border effect */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${unitColor} blur-xl -z-10`} />
      
      {/* Header */}
      <div
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-4">
          <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${unitColor} flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
            S{week.id}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
              Semana {week.id}: {week.title}
            </h3>
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">
              {week.description}
            </p>
          </div>
          <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Key Points Preview */}
        <div className="flex flex-wrap gap-2 mt-4">
          {week.keyPoints.slice(0, 2).map((point, i) => (
            <span key={i} className="px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
              {point.slice(0, 40)}...
            </span>
          ))}
        </div>
      </div>

      {/* Expanded Content */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-6">
          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-white/10 pb-4">
            {(['concepts', 'examples', 'resources'] as const).map((tab) => (
              <button
                key={tab}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTab(tab);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? `bg-gradient-to-r ${unitColor} text-white shadow-lg`
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab === 'concepts' && '📚 Conceptos'}
                {tab === 'examples' && '💡 Ejemplos'}
                {tab === 'resources' && '🔗 Recursos'}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="space-y-4">
            {activeTab === 'concepts' && (
              <div className="space-y-3 animate-fadeIn">
                {week.concepts.map((concept, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-gradient-to-r from-blue-900/30 to-cyan-900/20 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:translate-x-2"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center text-blue-300 text-sm font-bold">
                        {i + 1}
                      </span>
                      <p className="text-gray-300 text-sm leading-relaxed">{concept}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'examples' && (
              <div className="grid gap-3 animate-fadeIn">
                {week.examples.map((example, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-gradient-to-r from-purple-900/30 to-indigo-900/20 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group/example"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl group-hover/example:scale-125 transition-transform">🚀</span>
                      <p className="text-gray-300 text-sm leading-relaxed">{example}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="grid gap-3 animate-fadeIn">
                {week.resources.map((resource, i) => (
                  <a
                    key={i}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-teal-900/30 to-emerald-900/20 border border-teal-500/20 hover:border-teal-400/40 transition-all duration-300 group/link hover:translate-x-2"
                  >
                    <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-300 group-hover/link:bg-teal-500 group-hover/link:text-white transition-all">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate group-hover/link:text-teal-300 transition-colors">
                        {resource.title}
                      </p>
                      <p className="text-xs text-gray-500 truncate">{resource.url}</p>
                    </div>
                    <svg className="w-5 h-5 text-gray-500 group-hover/link:text-teal-300 group-hover/link:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Key Points Section */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-amber-900/20 to-orange-900/10 border border-amber-500/20">
            <h4 className="text-amber-300 font-semibold mb-3 flex items-center gap-2">
              <span className="text-xl">⭐</span> Puntos Clave
            </h4>
            <ul className="space-y-2">
              {week.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-amber-400 mt-1">▸</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* L Analysis Section */}
          {lAnalysisData[week.id] && (
            <LAnalysis
              weekId={week.id}
              title={week.title}
              analysis={lAnalysisData[week.id]}
              unitColor={unitColor}
            />
          )}

          {/* Detailed Concepts Section */}
          <DetailedConceptCard weekId={week.id} />
        </div>
      </div>
    </div>
  );
}
