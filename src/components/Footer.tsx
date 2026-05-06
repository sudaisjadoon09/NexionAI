import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Demo", href: "#demo" },
    { label: "Integrations", href: "#features" },
    { label: "API Documentation", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#cta" },
  ],
  Resources: [
    { label: "Help Center", href: "#" },
    { label: "Case Studies", href: "#testimonials" },
    { label: "Webinars", href: "#" },
    { label: "ROI Calculator", href: "#" },
    { label: "Partner Program", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "GDPR", href: "#" },
    { label: "Security", href: "#" },
  ],
};

const offices = [
  { city: "Dubai", address: "DIFC, Gate Village" },
  { city: "London", address: "Canary Wharf" },
  { city: "New York", address: "Midtown Manhattan" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-950 border-t border-surface-800/50">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 mb-6">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
              </div>
              <span className="font-heading text-lg font-bold text-white tracking-tight">
                Nexion <span className="text-primary-400">AI</span>
              </span>
            </a>

            <p className="text-surface-400 text-sm leading-relaxed mb-6 max-w-xs">
              Intelligent automation for real estate agencies. Capture more leads, respond instantly,
              and close more deals with AI-powered systems.
            </p>

            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <a href="mailto:hello@nexion.ai" className="flex items-center gap-2.5 text-sm text-surface-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                hello@nexion.ai
              </a>
              <a href="tel:+1-888-NEX-IONI" className="flex items-center gap-2.5 text-sm text-surface-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +1 (888) 639-4664
              </a>
            </div>

            {/* Offices */}
            <div className="space-y-2">
              {offices.map((office, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-surface-500">
                  <MapPin className="w-3 h-3" />
                  <span className="font-medium text-surface-400">{office.city}</span>
                  <span className="text-surface-600">—</span>
                  <span>{office.address}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-surface-300 mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group flex items-center gap-1 text-sm text-surface-500 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface-800/50">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-500">
            &copy; {new Date().getFullYear()} Nexion AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {/* Social icons */}
            {[
              { label: "LinkedIn", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" },
              { label: "Twitter", path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
            ].map((social, i) => (
              <a
                key={i}
                href="#"
                className="text-surface-500 hover:text-white transition-colors"
                aria-label={social.label}
              >
                <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
