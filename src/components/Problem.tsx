import { Clock, UserX, Repeat, AlertTriangle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const painPoints = [
  {
    icon: Clock,
    title: "Slow Response Times",
    description:
      "78% of buyers choose the first agent who responds. Your team can't reply to every inquiry within minutes — especially after hours.",
    stat: "78%",
    statLabel: "of leads go to first responder",
  },
  {
    icon: UserX,
    title: "Leads Falling Through the Cracks",
    description:
      "Without systematic follow-ups, high-value prospects go cold. Manual tracking in spreadsheets means lost revenue every single day.",
    stat: "40%",
    statLabel: "of leads never get a follow-up",
  },
  {
    icon: Repeat,
    title: "Repetitive Manual Work",
    description:
      "Your agents spend hours answering the same questions, qualifying tire-kickers, and updating CRMs instead of closing deals.",
    stat: "5hrs",
    statLabel: "wasted daily on admin tasks",
  },
  {
    icon: AlertTriangle,
    title: "Inconsistent Client Experience",
    description:
      "Every agent handles leads differently. Without a standardized system, your brand's experience is unpredictable and inconsistent.",
    stat: "60%",
    statLabel: "cite poor experience as reason to leave",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative py-24 lg:py-32 bg-surface-950 noise-overlay overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-red-500/5 rounded-full blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full mb-6">
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span className="text-sm font-medium text-red-400">The Problem</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
            Your Agency Is Bleeding
            <br />
            <span className="text-surface-400">Revenue Every Day</span>
          </h2>
          <p className="text-lg text-surface-400 max-w-2xl mx-auto leading-relaxed">
            Real estate moves fast. If your systems don't, you're leaving money on the table — 
            and your competitors are picking it up.
          </p>
        </AnimatedSection>

        {/* Pain point cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {painPoints.map((point, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="group relative h-full glass-dark rounded-2xl p-8 hover:border-surface-600/50 transition-all duration-500">
                {/* Icon */}
                <div className="flex items-center justify-center w-12 h-12 bg-red-500/10 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <point.icon className="w-6 h-6 text-red-400" />
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-3">
                  {point.title}
                </h3>

                <p className="text-surface-400 leading-relaxed mb-6">
                  {point.description}
                </p>

                {/* Stat */}
                <div className="flex items-end gap-2 pt-4 border-t border-surface-700/50">
                  <span className="text-3xl font-bold text-red-400 font-heading">{point.stat}</span>
                  <span className="text-sm text-surface-500 pb-1">{point.statLabel}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
