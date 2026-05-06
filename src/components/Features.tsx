import {
  MessageSquare,
  UserCheck,
  RefreshCw,
  Database,
  Globe,
  Calendar,
  BarChart2,
  Lock,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    icon: MessageSquare,
    title: "AI Chatbot — 24/7 Instant Replies",
    description:
      "Engage every website visitor and social media lead with natural, human-like conversations. Answer property queries, share listings, and book viewings — around the clock.",
  },
  {
    icon: UserCheck,
    title: "Smart Lead Qualification",
    description:
      "AI asks the right questions to identify serious buyers. Budget, location, timeline, property type — all captured and scored automatically before reaching your agents.",
  },
  {
    icon: RefreshCw,
    title: "Automated Follow-Up Sequences",
    description:
      "No lead goes cold. Intelligent drip campaigns via email, SMS, and WhatsApp keep prospects warm with personalized property recommendations and market updates.",
  },
  {
    icon: Database,
    title: "CRM Integration & Sync",
    description:
      "Seamlessly connects with Salesforce, HubSpot, Zoho, and custom CRMs. Every lead, conversation, and action syncs in real-time with zero manual data entry.",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description:
      "Communicate with prospects in Arabic, English, Mandarin, Spanish, and 40+ languages. Perfect for agencies serving international buyers in UAE, UK, and US markets.",
  },
  {
    icon: Calendar,
    title: "Automated Viewing Scheduler",
    description:
      "Let prospects book property viewings directly through the chatbot. Syncs with your team's calendars and sends automatic reminders to reduce no-shows by 60%.",
  },
  {
    icon: BarChart2,
    title: "Analytics & Insights Dashboard",
    description:
      "Track conversion rates, response times, lead sources, and agent performance. Data-driven insights help you optimize campaigns and allocate resources effectively.",
  },
  {
    icon: Lock,
    title: "Enterprise-Grade Security",
    description:
      "SOC 2 compliant infrastructure with end-to-end encryption. Your client data and conversations are protected with the highest security standards in the industry.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32 bg-surface-50 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <BarChart2 className="w-3.5 h-3.5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">Features</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 leading-tight mb-6">
            Everything You Need to
            <br />
            <span className="gradient-text">Dominate Your Market</span>
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto leading-relaxed">
            A comprehensive suite of AI-powered tools designed exclusively for real estate agencies 
            that want to scale without scaling headcount.
          </p>
        </AnimatedSection>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <AnimatedSection key={i} delay={i * 0.07}>
              <div className="group relative h-full bg-white rounded-2xl p-6 border border-surface-100 hover:border-primary-200 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                {/* Icon */}
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl mb-5 group-hover:scale-110 group-hover:from-primary-100 group-hover:to-primary-200 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>

                <h3 className="font-heading text-base font-bold text-surface-900 mb-2.5 leading-snug">
                  {feature.title}
                </h3>

                <p className="text-sm text-surface-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
