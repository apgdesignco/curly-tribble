import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Brain, Shield, Sparkles, Users, Heart, Compass } from 'lucide-react';

const ecosystemNodes = [
  {
    id: 'common-frame',
    title: 'Common Frame',
    icon: Brain,
    color: 'from-sage-400 to-sage-600',
    description: 'AI-powered mental health companion for structured self-reflection and emotional support.',
    position: { top: '20%', left: '15%' },
  },
  {
    id: 'cif-model',
    title: 'CIF Model',
    icon: Shield,
    color: 'from-lavender-400 to-lavender-600',
    description: 'Context-Integrity-Flow: Our ethical AI framework ensuring trust and transparency.',
    position: { top: '20%', right: '15%' },
  },
  {
    id: 'insights',
    title: 'Insights Engine',
    icon: Sparkles,
    color: 'from-blue-400 to-blue-600',
    description: 'Personalized analytics without manipulation—understand your patterns, maintain your agency.',
    position: { bottom: '25%', left: '10%' },
  },
  {
    id: 'community',
    title: 'Community Hub',
    icon: Users,
    color: 'from-pink-400 to-pink-600',
    description: 'Connect with peers in safe, moderated spaces. Coming 2026.',
    position: { bottom: '25%', right: '10%' },
  },
  {
    id: 'clinical',
    title: 'Clinical Bridge',
    icon: Heart,
    color: 'from-rose-400 to-rose-600',
    description: 'Seamless referrals to licensed therapists when you need human expertise.',
    position: { top: '50%', right: '5%' },
  },
];

export default function Ecosystem() {
  const [ref, isVisible] = useScrollAnimation(0.2);
  const [activeNode, setActiveNode] = useState(null);

  return (
    <section id="ecosystem" className="py-20 md:py-32 bg-gradient-to-b from-cream-100 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            The CFrame{' '}
            <span className="text-gradient from-sage-500 to-lavender-500">Ecosystem</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive platform for mental wellbeing, built on ethical AI principles
          </p>
        </div>

        {/* Ecosystem Visualization */}
        <div
          ref={ref}
          className={`relative transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          {/* Desktop: Interactive Diagram */}
          <div className="hidden md:block relative h-[600px] bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="relative">
                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-[800px] h-[600px] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  {ecosystemNodes.map((node, index) => {
                    const angle = (index * (360 / ecosystemNodes.length)) * (Math.PI / 180);
                    const radius = 250;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    return (
                      <line
                        key={node.id}
                        x1="400"
                        y1="300"
                        x2={400 + x}
                        y2={300 + y}
                        stroke={activeNode === node.id ? '#7db07d' : '#e5e7eb'}
                        strokeWidth={activeNode === node.id ? '3' : '2'}
                        strokeDasharray={activeNode === node.id ? '0' : '5,5'}
                        className="transition-all duration-300"
                      />
                    );
                  })}
                </svg>

                {/* Center Node */}
                <div className="relative z-10 bg-gradient-to-br from-navy-900 to-charcoal-900 text-white rounded-3xl p-8 shadow-2xl border-4 border-white">
                  <div className="text-center">
                    <Compass className="w-12 h-12 mx-auto mb-3 text-sage-300 animate-pulse-slow" />
                    <h3 className="text-2xl font-bold mb-2">CFrame</h3>
                    <p className="text-sm text-gray-300">Mental Health AI Platform</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Orbital Nodes */}
            {ecosystemNodes.map((node, index) => {
              const angle = (index * (360 / ecosystemNodes.length)) * (Math.PI / 180);
              const radius = 250;
              const x = 50 + (Math.cos(angle) * radius * 100) / 800;
              const y = 50 + (Math.sin(angle) * radius * 100) / 600;

              const Icon = node.icon;

              return (
                <div
                  key={node.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <button
                    onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
                    className={`group relative bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300 hover:scale-110 hover:shadow-2xl ${
                      activeNode === node.id
                        ? 'border-sage-500 scale-110 shadow-2xl'
                        : 'border-gray-200'
                    }`}
                  >
                    <div className={`bg-gradient-to-br ${node.color} w-12 h-12 rounded-xl flex items-center justify-center mb-3 mx-auto`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold text-center text-sm whitespace-nowrap">{node.title}</h4>

                    {/* Tooltip */}
                    {activeNode === node.id && (
                      <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 w-64 bg-white rounded-xl shadow-2xl p-4 border border-gray-200 z-30 animate-fade-in">
                        <p className="text-sm text-gray-700">{node.description}</p>
                      </div>
                    )}
                  </button>
                </div>
              );
            })}

            {/* Legend */}
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200">
              <p className="text-xs text-gray-600 mb-2 font-semibold">Click nodes to explore</p>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-3 h-3 rounded-full bg-sage-500" />
                <span>Core Products</span>
              </div>
            </div>
          </div>

          {/* Mobile: Card Grid */}
          <div className="md:hidden space-y-4">
            {ecosystemNodes.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
                >
                  <div className="flex items-start gap-4">
                    <div className={`bg-gradient-to-br ${node.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">{node.title}</h4>
                      <p className="text-sm text-gray-600">{node.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
