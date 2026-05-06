import { Cable, Cpu, Rocket, ArrowRight, CheckCircle2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    number: "01",
    icon: Cable,
    title: "Connect",
    subtitle: "Seamless Integration in 48 Hours",
    description:
      "We integrate Nexion AI with your existing website, social channels, WhatsApp, and CRM. No code changes needed on your end — our team handles everything.",
    bullets: [
      "Website widget installation",
      "CRM & calendar sync",
      "WhatsApp & social media channels",
    ],
    color: "from-primary-500 to-primary-600",
    lightColor: "bg-primary-50",
    textColor: "text-primary-600",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Automate",
    subtitle: "AI Trained on Your Business",
    description:
      "We train your AI assistant on your property listings, pricing, policies, and brand voice. It learns to qualify leads exactly the way your top agents do.",
    bullets: [
      "Custom AI training on your data",
      "Lead scoring & qualification rules",
      "Automated follow-up sequences",
    ],
    color: "from-accent-500 to-accent-600",
    lightColor: "bg-emerald-50",
    textColor: "text-emerald-600",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Grow",
    subtitle: "Scale Without Limits",
    description:
      "Go live and watch your pipeline transform. More leads captured, faster responses, higher conversion rates — all while your team focuses on high-value activities.",
    bullets: [
      "Real-time analytics dashboard",
      "Continuous AI optimization",
      "Dedicated success manager",
    ],
    color: "from-violet-500 to-violet-600",
    lightColor: "bg-violet-50",
    textColor: "text-violet-600",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 bg-surface-50 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-surface-200 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <Rocket className="w-3.5 h-3.5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">How It Works</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 leading-tight mb-6">
            Up and Running in
            <br />
            <span className="gradient-text">Three Simple Steps</span>
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto leading-relaxed">
            No lengthy onboarding. No complex setup. We handle the heavy lifting so you can start
            seeing results within the first week.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="group relative h-full bg-white rounded-2xl p-8 border border-surface-100 hover:border-surface-200 shadow-sm hover:shadow-xl transition-all duration-500">
                {/* Step number */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-heading text-5xl font-bold text-surface-100 group-hover:text-surface-200 transition-colors">
                    {step.number}
                  </span>
                  <div className={`flex items-center justify-center w-12 h-12 ${step.lightColor} rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className={`w-6 h-6 ${step.textColor}`} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-heading text-2xl font-bold text-surface-900 mb-2">
                  {step.title}
                </h3>
                <p className={`text-sm font-semibold ${step.textColor} mb-4`}>
                  {step.subtitle}
                </p>
                <p className="text-surface-500 leading-relaxed mb-6">
                  {step.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-3">
                  {step.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-surface-600">
                      <CheckCircle2 className={`w-4 h-4 ${step.textColor} shrink-0`} />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Connector arrow (hidden on mobile, shown on desktop between cards) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white border border-surface-200 rounded-full items-center justify-center shadow-sm">
                    <ArrowRight className="w-4 h-4 text-surface-400" />
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
