import { Heart, Linkedin, Mail, FileText, Shield } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    legal: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Ethics Framework', href: '#ethics' },
    ],
    company: [
      { label: 'About', href: '#team' },
      { label: 'Press Kit', href: '#press' },
      { label: 'Careers', href: '#contact' },
    ],
  };

  return (
    <footer className="bg-gradient-to-br from-navy-900 via-charcoal-900 to-navy-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4">
              <span className="text-gradient from-sage-300 to-lavender-300">CFrame</span>
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              AI that cares, by design. Building the future of ethical mental health support,
              one conversation at a time.
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/company/cframe-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-white/20 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@cframe.ai"
                className="bg-white/10 backdrop-blur-sm p-3 rounded-full hover:bg-white/20 transition-colors duration-200"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-sage-300 transition-colors duration-200 flex items-center gap-2"
                  >
                    {link.label === 'Privacy Policy' && <Shield className="w-4 h-4" />}
                    {link.label === 'Terms of Service' && <FileText className="w-4 h-4" />}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-sage-300 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-gray-400">
              © {currentYear} CFrame. All rights reserved.
            </p>

            {/* Tagline */}
            <p className="text-sm text-gray-300 flex items-center gap-2">
              <Heart className="w-4 h-4 text-sage-400" />
              <span>CFrame — AI that cares, by design.</span>
            </p>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <p className="text-xs text-gray-400 leading-relaxed">
              <span className="font-semibold text-white">Important:</span> CFrame and Common Frame
              are tools for self-reflection and mental health support. They are not substitutes for
              professional medical advice, diagnosis, or treatment. If you're experiencing a mental
              health crisis, please contact a licensed healthcare provider or call the National Suicide
              Prevention Lifeline at 988.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
