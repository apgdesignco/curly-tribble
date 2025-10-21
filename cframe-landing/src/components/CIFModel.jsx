import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Database, ShieldCheck, Workflow } from 'lucide-react';

const principles = [
  {
    id: 'context',
    title: 'CONTEXT',
    icon: Database,
    color: 'sage',
    description: 'AI that remembers without exploitation',
    details: 'We preserve conversation history and user preferences to provide meaningful continuity. But unlike surveillance capitalism, we never use your data to manipulate, advertise, or train models for others.',
    example: 'Example: Common Frame recalls your previous reflections to offer relevant prompts—but never to sell you products or predict behavior for profit.',
  },
  {
    id: 'integrity',
    title: 'INTEGRITY',
    icon: ShieldCheck,
    color: 'lavender',
    description: 'No dark patterns, no data selling, radical transparency',
    details: 'Every design choice prioritizes your wellbeing over engagement metrics. We disclose our AI limitations, business model, and data practices in plain language.',
    example: 'Example: We show you exactly what data we collect, why, and give you one-click deletion. No fine print, no gotchas.',
  },
  {
    id: 'flow',
    title: 'FLOW',
    icon: Workflow,
    color: 'blue',
    description: 'Seamless UX that respects user agency',
    details: 'Technology should fade into the background, supporting your goals without friction or coercion. We design for clarity, not addiction.',
    example: 'Example: Common Frame suggests when to close the app and rest—we optimize for your wellbeing, not our screen time.',
  },
];

export default function CIFModel() {
  const [ref, isVisible] = useScrollAnimation(0.2);
  const [activePrinciple, setActivePrinciple] = useState(null);

  return (
    <section id="ethics" className="py-20 md:py-32 bg-gradient-to-b from-white via-cream-100 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Ethical Foundation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            The CIF Model: Context-Integrity-Flow
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Three principles that guide every product decision we make
          </p>
        </div>

        {/* Venn Diagram - Desktop */}
        <div
          ref={ref}
          className={`hidden md:block mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="relative h-[500px] bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-xl overflow-hidden border border-gray-200 p-12">
            {/* SVG Venn Diagram */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 500">
              {/* Three overlapping circles */}
              <circle
                cx="250"
                cy="200"
                r="140"
                fill="#7db07d"
                opacity={activePrinciple === 'context' || !activePrinciple ? '0.3' : '0.1'}
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setActivePrinciple('context')}
                onMouseLeave={() => setActivePrinciple(null)}
              />
              <circle
                cx="350"
                cy="200"
                r="140"
                fill="#8b5cf6"
                opacity={activePrinciple === 'integrity' || !activePrinciple ? '0.3' : '0.1'}
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setActivePrinciple('integrity')}
                onMouseLeave={() => setActivePrinciple(null)}
              />
              <circle
                cx="300"
                cy="320"
                r="140"
                fill="#3b82f6"
                opacity={activePrinciple === 'flow' || !activePrinciple ? '0.3' : '0.1'}
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setActivePrinciple('flow')}
                onMouseLeave={() => setActivePrinciple(null)}
              />

              {/* Labels */}
              <text x="250" y="100" textAnchor="middle" className="fill-gray-700 font-bold text-xl">
                CONTEXT
              </text>
              <text x="350" y="100" textAnchor="middle" className="fill-gray-700 font-bold text-xl">
                INTEGRITY
              </text>
              <text x="300" y="450" textAnchor="middle" className="fill-gray-700 font-bold text-xl">
                FLOW
              </text>

              {/* Center intersection label */}
              <text x="300" y="245" textAnchor="middle" className="fill-gray-900 font-bold text-base">
                Ethical AI
              </text>
            </svg>

            {/* Principle Details Box */}
            {activePrinciple && (
              <div className="absolute bottom-8 left-8 right-8 bg-white rounded-2xl p-6 shadow-2xl border-2 border-gray-200 animate-fade-in z-10">
                {(() => {
                  const principle = principles.find(p => p.id === activePrinciple);
                  const Icon = principle.icon;
                  return (
                    <>
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`bg-gradient-to-br from-${principle.color}-400 to-${principle.color}-600 w-10 h-10 rounded-lg flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-lg">{principle.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{principle.details}</p>
                      <p className="text-xs text-gray-500 italic">{principle.example}</p>
                    </>
                  );
                })()}
              </div>
            )}

            {/* Instruction */}
            {!activePrinciple && (
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
                <p className="text-sm text-gray-500 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full">
                  Hover over each circle to learn more
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Principle Cards - Mobile & Desktop Detail */}
        <div className="grid md:grid-cols-3 gap-8">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <div
                key={principle.id}
                className={`bg-white rounded-2xl p-8 shadow-lg border-2 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                  activePrinciple === principle.id
                    ? 'border-sage-500 md:scale-105'
                    : 'border-gray-200'
                } ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setActivePrinciple(principle.id)}
                onMouseLeave={() => setActivePrinciple(null)}
              >
                <div className={`bg-gradient-to-br from-${principle.color}-400 to-${principle.color}-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">{principle.title}</h3>
                <p className="text-gray-600 font-semibold mb-4">{principle.description}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{principle.details}</p>

                {/* Example */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200">
                  <p className="text-xs text-gray-700 leading-relaxed">
                    <span className="font-semibold">Example:</span> {principle.example.replace('Example: ', '')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-br from-navy-900 to-charcoal-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Our Commitment
            </h3>
            <p className="text-lg text-gray-200 leading-relaxed max-w-3xl mx-auto">
              The CIF Model isn't just theory—it's a binding framework. We publish annual audits,
              open-source our ethics reviews, and hold ourselves accountable to independent oversight.
              Because trust isn't given. It's earned, every single day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
