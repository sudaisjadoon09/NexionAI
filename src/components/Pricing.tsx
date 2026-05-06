import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const plans = [
  {
    name: "Starter",
    description: "For small agencies getting started with AI automation",
    price: "1,497",
    period: "/month",
    features: [
      "AI Chatbot (1 website)",
      "Up to 500 conversations/month",
      "Basic lead qualification",
      "Email follow-up sequences",
      "CRM integration (1 platform)",
      "Standard analytics dashboard",
      "Email support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Professional",
    description: "For growing agencies ready to scale their pipeline",
    price: "2,997",
    period: "/month",
    features: [
      "AI Chatbot (up to 5 channels)",
      "Unlimited conversations",
      "Advanced lead scoring & routing",
      "Email + SMS + WhatsApp follow-ups",
      "Multi-CRM integration",
      "Multilingual support (10 languages)",
      "Automated viewing scheduler",
      "Advanced analytics & reporting",
      "Priority support + dedicated CSM",
    ],
    cta: "Book a Demo",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For large agencies and property groups with custom needs",
    price: "Custom",
    period: "",
    features: [
      "Everything in Professional",
      "Unlimited channels & websites",
      "Custom AI model training",
      "White-label solution",
      "API access & custom integrations",
      "40+ language support",
      "SLA guarantees",
      "Dedicated implementation team",
      "Quarterly business reviews",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-surface-50 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-100/30 rounded-full blur-[200px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">Pricing</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 leading-tight mb-6">
            Simple, Transparent
            <br />
            <span className="gradient-text">Pricing That Scales</span>
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto leading-relaxed">
            Choose the plan that fits your agency. All plans include setup, training,
            and ongoing optimization. No hidden fees.
          </p>
        </AnimatedSection>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <AnimatedSection key={i} delay={i * 0.12}>
              <div
                className={`group relative h-full rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1 ${
                  plan.highlighted
                    ? "bg-surface-900 text-white shadow-2xl shadow-surface-900/30 ring-1 ring-surface-700"
                    : "bg-white border border-surface-100 hover:border-surface-200 shadow-sm hover:shadow-xl"
                }`}
              >
                {/* Popular badge */}
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-4 py-1.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-xs font-semibold text-white shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-8">
                  <h3 className={`font-heading text-xl font-bold mb-2 ${
                    plan.highlighted ? "text-white" : "text-surface-900"
                  }`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm ${
                    plan.highlighted ? "text-surface-400" : "text-surface-500"
                  }`}>
                    {plan.description}
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-8">
                  {plan.price !== "Custom" && (
                    <span className={`text-sm font-medium ${
                      plan.highlighted ? "text-surface-400" : "text-surface-500"
                    }`}>
                      $
                    </span>
                  )}
                  <span className={`font-heading text-4xl font-bold ${
                    plan.highlighted ? "text-white" : "text-surface-900"
                  }`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={`text-sm ${
                      plan.highlighted ? "text-surface-400" : "text-surface-500"
                    }`}>
                      {plan.period}
                    </span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-accent-400" : "text-primary-500"
                      }`} />
                      <span className={`text-sm ${
                        plan.highlighted ? "text-surface-300" : "text-surface-600"
                      }`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#cta"
                  className={`group/btn flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${
                    plan.highlighted
                      ? "bg-white text-surface-900 hover:bg-surface-100 shadow-lg"
                      : "bg-surface-900 text-white hover:bg-surface-800 shadow-lg shadow-surface-900/20"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom note */}
        <AnimatedSection delay={0.4} className="text-center mt-12">
          <p className="text-sm text-surface-400">
            All plans include a 14-day free trial. No credit card required. Cancel anytime.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
