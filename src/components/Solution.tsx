import { Bot, Workflow, BarChart3, ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const pillars = [
  {
    icon: Bot,
    title: "Intelligent AI Chatbot",
    description:
      "Your always-on virtual agent that engages visitors instantly, answers property questions, and qualifies leads — in multiple languages, 24/7.",
    color: "from-primary-500 to-primary-700",
    bgColor: "bg-primary-50",
    iconColor: "text-primary-600",
  },
  {
    icon: Workflow,
    title: "Smart Automation Engine",
    description:
      "Automated workflows that capture lead data, schedule viewings, send property details, and trigger follow-up sequences — without human effort.",
    color: "from-accent-500 to-accent-600",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: BarChart3,
    title: "Seamless CRM Integration",
    description:
      "Every interaction, every lead, every data point flows directly into your existing CRM. No copy-pasting. No lost information. Complete visibility.",
    color: "from-violet-500 to-violet-700",
    bgColor: "bg-violet-50",
    iconColor: "text-violet-600",
  },
];

export default function Solution() {
  return (
    <section id="solutions" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary-100/40 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-accent-400/10 rounded-full blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <Workflow className="w-3.5 h-3.5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">The Solution</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 leading-tight mb-6">
            One Intelligent System.
            <br />
            <span className="gradient-text">Every Lead Handled.</span>
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto leading-relaxed">
            Nexion AI combines conversational AI, workflow automation, and deep CRM integration 
            into a single platform built specifically for real estate.
          </p>
        </AnimatedSection>

        {/* Three pillars */}
        <div className="grid lg:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="group relative h-full bg-white rounded-2xl p-8 border border-surface-100 hover:border-surface-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                {/* Gradient bar top */}
                <div className={`absolute top-0 left-8 right-8 h-1 bg-gradient-to-r ${pillar.color} rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Icon */}
                <div className={`flex items-center justify-center w-14 h-14 ${pillar.bgColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <pillar.icon className={`w-7 h-7 ${pillar.iconColor}`} />
                </div>

                <h3 className="font-heading text-xl font-bold text-surface-900 mb-4">
                  {pillar.title}
                </h3>

                <p className="text-surface-500 leading-relaxed mb-6">
                  {pillar.description}
                </p>

                <a
                  href="#features"
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${pillar.iconColor} group-hover:gap-3 transition-all duration-300`}
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
