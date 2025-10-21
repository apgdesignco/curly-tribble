import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { AlertCircle, Target } from 'lucide-react';

const crisisData = [
  { category: 'Wait Time\n(weeks)', value: 12, color: '#ef4444' },
  { category: 'Avg Cost\n($/session)', value: 150, color: '#f59e0b', normalized: 75 },
  { category: 'Access Gap\n(millions)', value: 60, color: '#dc2626' },
  { category: 'Stigma\nBarrier (%)', value: 45, color: '#b91c1c' },
];

export default function ProblemVision() {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <section id="vision" className="py-20 md:py-32 bg-gradient-to-b from-white to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* The Crisis */}
          <div
            ref={ref}
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-100 rounded-lg">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                The Crisis
              </h2>
            </div>

            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Mental health care is broken. Long wait times, prohibitive costs, and persistent stigma
              leave millions without access to support when they need it most.
            </p>

            {/* Animated Bar Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={crisisData} margin={{ top: 20, right: 10, left: 10, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="category"
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                    angle={0}
                    textAnchor="middle"
                    height={60}
                  />
                  <YAxis tick={{ fill: '#6b7280' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    formatter={(value, name, props) => {
                      if (props.payload.category.includes('Cost')) {
                        return [`$${value}`, 'Average Cost'];
                      }
                      return [value, 'Value'];
                    }}
                  />
                  <Bar
                    dataKey={entry => entry.normalized || entry.value}
                    animationBegin={200}
                    animationDuration={1500}
                    radius={[8, 8, 0, 0]}
                  >
                    {crisisData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 text-gray-600">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2" />
                <p><span className="font-semibold">1 in 5</span> adults experience mental illness annually</p>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2" />
                <p><span className="font-semibold">60 million</span> Americans lack adequate access to care</p>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2" />
                <p><span className="font-semibold">45%</span> don't seek help due to stigma</p>
              </div>
            </div>
          </div>

          {/* Our Vision */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-sage-100 to-lavender-100 rounded-lg">
                <Target className="w-6 h-6 text-sage-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our Vision
              </h2>
            </div>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              We believe AI can be a bridge—not a replacement—to human connection and professional care.
              CFrame creates ethical, transparent AI companions that meet people where they are.
            </p>

            <div className="space-y-6">
              {/* Vision Cards */}
              <div className="bg-gradient-to-br from-sage-50 to-white border border-sage-200 rounded-xl p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-3">Accessible Support</h3>
                <p className="text-gray-700 leading-relaxed">
                  24/7 AI-powered mental health companions that provide immediate, evidence-based support
                  at a fraction of traditional therapy costs.
                </p>
              </div>

              <div className="bg-gradient-to-br from-lavender-50 to-white border border-lavender-200 rounded-xl p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-3">Privacy-First Design</h3>
                <p className="text-gray-700 leading-relaxed">
                  Your data belongs to you. No selling, no exploitation. We build trust through radical
                  transparency and user control.
                </p>
              </div>

              <div className="bg-gradient-to-br from-cream-100 to-white border border-cream-300 rounded-xl p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-3">Human-Centered AI</h3>
                <p className="text-gray-700 leading-relaxed">
                  AI that enhances, not replaces, human connection. We design for agency, clarity,
                  and genuine wellbeing—never manipulation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
