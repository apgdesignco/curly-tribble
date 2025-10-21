import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Heart, Eye, Shield } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Ethics First',
    description: 'Every product decision starts with: Does this serve the user\'s wellbeing?',
    color: 'from-rose-500 to-rose-600',
  },
  {
    icon: Eye,
    title: 'Human-Centered AI',
    description: 'Technology that enhances human connection, never replaces it.',
    color: 'from-sage-500 to-sage-600',
  },
  {
    icon: Shield,
    title: 'Transparent by Design',
    description: 'Radical transparency in data practices, AI limitations, and business model.',
    color: 'from-lavender-500 to-lavender-600',
  },
];

export default function Team() {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <section id="team" className="py-20 md:py-32 bg-gradient-to-b from-white to-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Team & Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built by people who believe AI can—and should—be a force for good
          </p>
        </div>

        {/* Founder */}
        <div
          ref={ref}
          className={`mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Photo Placeholder */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-sage-400 to-lavender-500 flex items-center justify-center shadow-lg">
                    <span className="text-6xl text-white font-bold">TG</span>
                  </div>
                </div>

                {/* Bio */}
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Tony Gianni</h3>
                  <p className="text-lg text-sage-600 font-semibold mb-4">
                    Founder & Chief Product Officer
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Tony founded CFrame after witnessing the mental health crisis firsthand—friends
                    waiting months for therapy, others priced out of care entirely. With a background
                    in product design and a passion for ethical tech, he set out to build AI tools
                    that prioritize human dignity over engagement metrics.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    His vision: mental health support should be accessible, affordable, and built on
                    trust. CFrame is the manifestation of that belief—AI that cares, by design.
                  </p>

                  {/* Links */}
                  <div className="mt-6 flex gap-4">
                    <a
                      href="https://linkedin.com/in/tonygianni"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sage-600 hover:text-sage-700 font-medium transition-colors"
                    >
                      LinkedIn →
                    </a>
                    <a
                      href="mailto:tony@cframe.ai"
                      className="text-sage-600 hover:text-sage-700 font-medium transition-colors"
                    >
                      Email →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h3>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className={`transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                    <div className={`bg-gradient-to-br ${value.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Join the Team CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-sage-50 to-lavender-50 rounded-2xl p-8 border border-sage-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">We're Hiring</h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Looking for passionate engineers, designers, and mental health professionals who want
              to build the future of ethical AI. Join us.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-sage-500 to-lavender-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
