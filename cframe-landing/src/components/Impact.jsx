import { useScrollAnimation, useCountUp } from '../hooks/useScrollAnimation';
import { Users, DollarSign, Clock, TrendingUp } from 'lucide-react';

const impactStats = [
  {
    icon: Users,
    end: 20,
    suffix: '%',
    label: 'of adults experience mental illness',
    color: 'from-red-500 to-red-600',
  },
  {
    icon: DollarSign,
    end: 150,
    prefix: '$',
    suffix: '/session',
    label: 'Average therapy cost',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Clock,
    end: 60,
    suffix: 'M',
    label: 'Americans lack adequate access',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: TrendingUp,
    end: 45,
    suffix: '%',
    label: 'Don\'t seek help due to stigma',
    color: 'from-pink-500 to-pink-600',
  },
];

export default function Impact() {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <section id="impact" className="py-20 md:py-32 bg-gradient-to-b from-white via-lavender-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why It{' '}
            <span className="text-gradient from-sage-500 to-lavender-500">Matters</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The mental health crisis is real. AI can be part of the solution—if built responsibly.
          </p>
        </div>

        {/* Animated Stats Grid */}
        <div
          ref={ref}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;
            const count = useCountUp(stat.end, 2000, isVisible);

            return (
              <div
                key={stat.label}
                className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-200 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`bg-gradient-to-br ${stat.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.prefix}{count}{stat.suffix}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Our Approach */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              AI as a Bridge, Not a Replacement
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              We're not trying to replace therapists. We're building tools to fill gaps in access,
              provide immediate support during crises, and help people build self-awareness between
              professional sessions. CFrame complements human care—it doesn't substitute for it.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-sage-50 border border-sage-200 rounded-xl px-6 py-3">
                <p className="text-sm font-semibold text-sage-700">24/7 Availability</p>
              </div>
              <div className="bg-lavender-50 border border-lavender-200 rounded-xl px-6 py-3">
                <p className="text-sm font-semibold text-lavender-700">Affordable Access</p>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl px-6 py-3">
                <p className="text-sm font-semibold text-blue-700">Stigma-Free Support</p>
              </div>
              <div className="bg-pink-50 border border-pink-200 rounded-xl px-6 py-3">
                <p className="text-sm font-semibold text-pink-700">Clinical Referrals</p>
              </div>
            </div>
          </div>
        </div>

        {/* Network Visualization */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="bg-gradient-to-br from-navy-900 to-charcoal-900 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-4 text-center">
                Connecting Underserved Communities
              </h3>
              <p className="text-lg text-gray-300 mb-12 text-center max-w-2xl mx-auto">
                CFrame reaches populations often left behind by traditional mental health systems
              </p>

              {/* Network Graph Simulation */}
              <div className="relative h-[400px] flex items-center justify-center">
                {/* Central Node */}
                <div className="absolute z-20 bg-gradient-to-br from-sage-400 to-lavender-500 rounded-2xl p-6 shadow-2xl border-4 border-white">
                  <p className="text-white font-bold text-lg text-center">CFrame</p>
                </div>

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full">
                  {/* Lines to outer nodes */}
                  <line x1="50%" y1="50%" x2="20%" y2="20%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="80%" y2="20%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="10%" y2="50%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="90%" y2="50%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="20%" y2="80%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="80%" y2="80%" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" />
                </svg>

                {/* Outer Nodes */}
                <div className="absolute top-[10%] left-[15%] bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <p className="text-white text-sm font-medium text-center">Rural<br/>Communities</p>
                </div>
                <div className="absolute top-[10%] right-[15%] bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <p className="text-white text-sm font-medium text-center">Low-Income<br/>Families</p>
                </div>
                <div className="absolute top-1/2 left-[2%] transform -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <p className="text-white text-sm font-medium text-center">Young<br/>Adults</p>
                </div>
                <div className="absolute top-1/2 right-[2%] transform -translate-y-1/2 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <p className="text-white text-sm font-medium text-center">LGBTQ+<br/>Youth</p>
                </div>
                <div className="absolute bottom-[10%] left-[15%] bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <p className="text-white text-sm font-medium text-center">Veterans</p>
                </div>
                <div className="absolute bottom-[10%] right-[15%] bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <p className="text-white text-sm font-medium text-center">Immigrant<br/>Communities</p>
                </div>
              </div>
            </div>

            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 bg-sage-400 rounded-full blur-3xl animate-pulse-slow" />
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-lavender-400 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
