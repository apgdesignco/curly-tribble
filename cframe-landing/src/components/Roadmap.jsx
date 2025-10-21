import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CheckCircle2, Circle, Target, Rocket, Users, TrendingUp } from 'lucide-react';

const milestones = [
  {
    id: 'q4-2024',
    quarter: 'Q4 2024',
    title: 'Private Beta Launch',
    status: 'completed',
    icon: CheckCircle2,
    items: [
      'Core journaling features',
      '100 beta testers',
      'Initial feedback loops',
    ],
  },
  {
    id: 'q1-2025',
    quarter: 'Q1 2025',
    title: 'Public Beta',
    status: 'in-progress',
    icon: Rocket,
    items: [
      'Waitlist opens (1,000 users)',
      'Evidence-based frameworks (CBT, ACT)',
      'Mobile app launch (iOS/Android)',
    ],
  },
  {
    id: 'q2-2025',
    quarter: 'Q2 2025',
    title: 'Platform Expansion',
    status: 'upcoming',
    icon: Target,
    items: [
      'Clinical partnerships',
      'Therapist referral network',
      'API for integration partners',
    ],
  },
  {
    id: 'q3-2025',
    quarter: 'Q3 2025',
    title: 'Scale & Insights',
    status: 'upcoming',
    icon: TrendingUp,
    items: [
      '10,000+ active users',
      'Advanced analytics dashboard',
      'Multi-language support',
    ],
  },
  {
    id: 'q4-2025',
    quarter: 'Q4 2025',
    title: 'Community Features',
    status: 'upcoming',
    icon: Users,
    items: [
      'Peer support groups',
      'Moderated forums',
      'Therapist-led workshops',
    ],
  },
  {
    id: '2026',
    quarter: '2026',
    title: 'Enterprise & Research',
    status: 'future',
    icon: Circle,
    items: [
      'B2B partnerships (employers, schools)',
      'Clinical research studies',
      'Open-source ethics framework',
    ],
  },
];

export default function Roadmap() {
  const [ref, isVisible] = useScrollAnimation(0.2);
  const [expandedMilestone, setExpandedMilestone] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'from-green-500 to-green-600';
      case 'in-progress':
        return 'from-blue-500 to-blue-600';
      case 'upcoming':
        return 'from-sage-500 to-sage-600';
      case 'future':
        return 'from-gray-400 to-gray-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-cream-100 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-sage-500 to-lavender-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            For Investors & Partners
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Traction & Roadmap
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our journey from beta to market leader in ethical mental health AI
          </p>
        </div>

        {/* Timeline - Desktop */}
        <div
          ref={ref}
          className={`hidden md:block transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-16 left-0 right-0 h-1 bg-gray-200 rounded-full" />
            <div
              className="absolute top-16 left-0 h-1 bg-gradient-to-r from-green-500 via-blue-500 to-sage-500 rounded-full transition-all duration-1000"
              style={{ width: isVisible ? '33%' : '0%' }}
            />

            {/* Milestones */}
            <div className="grid grid-cols-6 gap-4">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                const isExpanded = expandedMilestone === milestone.id;

                return (
                  <div
                    key={milestone.id}
                    className={`transition-all duration-500`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Node */}
                    <div className="flex flex-col items-center mb-4">
                      <button
                        onClick={() => setExpandedMilestone(isExpanded ? null : milestone.id)}
                        className={`bg-gradient-to-br ${getStatusColor(milestone.status)} w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 mb-3 relative z-10 border-4 border-white`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </button>
                      <p className="text-xs font-semibold text-gray-600 text-center">
                        {milestone.quarter}
                      </p>
                    </div>

                    {/* Card */}
                    <div
                      className={`bg-white rounded-xl p-4 shadow-lg border-2 transition-all duration-300 ${
                        isExpanded
                          ? 'border-sage-500 scale-105'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <h3 className="font-bold text-sm mb-3 text-gray-900 leading-tight">
                        {milestone.title}
                      </h3>

                      <ul className="space-y-2">
                        {milestone.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                            <div className="w-1.5 h-1.5 bg-sage-500 rounded-full mt-1.5 flex-shrink-0" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>

                      {milestone.status === 'completed' && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <span className="text-xs font-semibold text-green-600">✓ Completed</span>
                        </div>
                      )}
                      {milestone.status === 'in-progress' && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <span className="text-xs font-semibold text-blue-600">→ In Progress</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Timeline - Mobile */}
        <div className="md:hidden space-y-6">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;

            return (
              <div
                key={milestone.id}
                className={`transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-4">
                  {/* Timeline Line */}
                  <div className="flex flex-col items-center">
                    <div className={`bg-gradient-to-br ${getStatusColor(milestone.status)} w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-white flex-shrink-0`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-200 mt-2" />
                    )}
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-white rounded-xl p-6 shadow-lg border border-gray-200 mb-4">
                    <p className="text-xs font-semibold text-gray-500 mb-1">{milestone.quarter}</p>
                    <h3 className="font-bold text-lg mb-3 text-gray-900">{milestone.title}</h3>

                    <ul className="space-y-2 mb-4">
                      {milestone.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-sage-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {milestone.status === 'completed' && (
                      <div className="pt-3 border-t border-gray-200">
                        <span className="text-sm font-semibold text-green-600">✓ Completed</span>
                      </div>
                    )}
                    {milestone.status === 'in-progress' && (
                      <div className="pt-3 border-t border-gray-200">
                        <span className="text-sm font-semibold text-blue-600">→ In Progress</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Funding CTA */}
        <div className="mt-16 bg-gradient-to-br from-navy-900 to-charcoal-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">Seeking Seed Funding</h3>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              We're raising our seed round to scale Common Frame, expand our team, and build
              the most trusted mental health AI platform. Join us in making mental health support
              accessible to millions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-navy-900 px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:scale-105 transition-all duration-200"
              >
                Request Pitch Deck
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 hover:border-white/50 backdrop-blur-sm transition-all duration-200"
              >
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
