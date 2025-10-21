import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MessageSquare, Lock, BookOpen, TrendingUp, ArrowRight } from 'lucide-react';

const emotionalJourneyData = [
  { day: 'Mon', before: 3, after: 3, label: 'Week 1' },
  { day: 'Tue', before: 3.5, after: 4, label: '' },
  { day: 'Wed', before: 3, after: 4.5, label: '' },
  { day: 'Thu', before: 3.5, after: 5, label: '' },
  { day: 'Fri', before: 4, after: 5.5, label: 'Week 2' },
  { day: 'Sat', before: 3.5, after: 6, label: '' },
  { day: 'Sun', before: 4, after: 6.5, label: 'Week 3' },
];

const features = [
  {
    icon: MessageSquare,
    title: 'Contextual AI Journaling',
    description: 'Conversational prompts that remember your history and adapt to your needs—without exploitation.',
    color: 'from-sage-500 to-sage-600',
  },
  {
    icon: Lock,
    title: 'Privacy-First Architecture',
    description: 'End-to-end encryption. Your data stays yours. No selling, no tracking, no dark patterns.',
    color: 'from-lavender-500 to-lavender-600',
  },
  {
    icon: BookOpen,
    title: 'Evidence-Based Frameworks',
    description: 'Rooted in CBT, ACT, and mindfulness—clinically validated approaches that work.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: TrendingUp,
    title: 'Personalized Insights',
    description: 'Understand your patterns and progress. Clarity without manipulation or addictive design.',
    color: 'from-pink-500 to-pink-600',
  },
];

export default function CommonFrame() {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <section id="product" className="py-20 md:py-32 bg-gradient-to-b from-white via-lavender-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-sage-500 to-lavender-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Our Flagship Product
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Common Frame
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            An AI-powered mental health companion that helps you understand yourself better,
            one reflection at a time.
          </p>
        </div>

        {/* What It Does */}
        <div
          ref={ref}
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-gradient-to-br from-navy-900 to-charcoal-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-4">What It Does</h3>
            <p className="text-lg text-gray-200 leading-relaxed mb-6">
              Common Frame guides you through structured self-reflection using AI that understands
              your unique context. It's like having a thoughtful companion who remembers your journey,
              asks the right questions, and helps you see patterns you might miss—all while respecting
              your privacy and agency.
            </p>
            <div className="flex flex-wrap gap-3">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <span className="text-sm">Daily Check-ins</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <span className="text-sm">Mood Tracking</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <span className="text-sm">Guided Exercises</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                <span className="text-sm">Progress Insights</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`bg-gradient-to-br ${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Emotional Journey Visualization */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Your Journey, Visualized
              </h3>
              <p className="text-gray-600">
                Track emotional wellbeing over time with personalized insights
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-300" />
                <span className="text-gray-600">Baseline</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-sage-500" />
                <span className="text-gray-600">With Common Frame</span>
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={emotionalJourneyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAfter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7db07d" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7db07d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="day"
                tick={{ fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
              />
              <YAxis
                tick={{ fill: '#6b7280' }}
                axisLine={{ stroke: '#e5e7eb' }}
                domain={[0, 10]}
                label={{ value: 'Wellbeing Score', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area
                type="monotone"
                dataKey="after"
                stroke="#7db07d"
                strokeWidth={3}
                fill="url(#colorAfter)"
                animationDuration={2000}
              />
              <Line
                type="monotone"
                dataKey="before"
                stroke="#9ca3af"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="mt-8 bg-gradient-to-r from-sage-50 to-lavender-50 rounded-xl p-6 border border-sage-200">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-semibold">Note:</span> This is a stylized representation. Actual results vary
              by individual. Common Frame is a tool for self-reflection and awareness—not a substitute for
              professional mental health treatment.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sage-500 to-lavender-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            Join the Waitlist
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
