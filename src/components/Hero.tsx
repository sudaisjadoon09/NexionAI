import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, Shield, TrendingUp } from "lucide-react";

const stats = [
  { icon: Zap, value: "3x", label: "Faster Response" },
  { icon: TrendingUp, value: "67%", label: "More Conversions" },
  { icon: Shield, value: "24/7", label: "Always Active" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {/* Gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-50 via-primary-50/40 to-surface-50" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />

        {/* Radial gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary-400/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-accent-400/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-300/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 lg:pt-40 lg:pb-28 w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-600" />
              </span>
              <span className="text-sm font-medium text-primary-700">
                Now serving 200+ agencies worldwide
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-surface-900 mb-6"
            >
              Stop Losing Leads.
              <br />
              <span className="gradient-text">Start Closing Deals.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg lg:text-xl text-surface-500 leading-relaxed max-w-xl mb-10"
            >
              Nexion AI builds intelligent automation systems that capture, qualify, and follow up with every lead instantly &mdash; so your real estate team can focus on what matters: closing.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-14"
            >
              <a
                href="#cta"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-surface-900 text-white font-semibold rounded-xl hover:bg-surface-800 transition-all duration-300 shadow-xl shadow-surface-900/20 hover:shadow-2xl hover:shadow-surface-900/30 hover:-translate-y-0.5"
              >
                Book a Free Demo
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
              <a
                href="#demo"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-surface-700 font-semibold rounded-xl border border-surface-200 hover:border-surface-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="flex items-center justify-center w-8 h-8 bg-primary-50 rounded-full group-hover:bg-primary-100 transition-colors">
                  <Play className="w-3.5 h-3.5 text-primary-600 ml-0.5" />
                </span>
                Watch Demo
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-8 lg:gap-10"
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-primary-50 rounded-xl">
                    <stat.icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-surface-900 font-heading">{stat.value}</div>
                    <div className="text-xs text-surface-400 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -5 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            {/* Glow behind */}
            <div className="absolute -inset-8 bg-gradient-to-br from-primary-400/20 via-accent-400/10 to-primary-500/20 rounded-3xl blur-3xl" />

            {/* Main image card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-surface-900/20 border border-surface-200/50">
              <img
                src="/images/hero-dashboard.png"
                alt="Nexion AI Dashboard"
                className="w-full h-auto"
                loading="eager"
              />
              {/* Overlay shimmer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10" />
            </div>

            {/* Floating notification card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="absolute -bottom-6 -left-8 glass rounded-xl p-4 shadow-xl max-w-[220px] animate-float"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-semibold text-surface-800">New Lead Captured</span>
              </div>
              <p className="text-xs text-surface-500">
                AI qualified and routed to Sarah M. in 3 seconds
              </p>
            </motion.div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="absolute -top-4 -right-6 glass rounded-xl p-4 shadow-xl animate-float"
              style={{ animationDelay: "2s" }}
            >
              <div className="text-xs font-medium text-surface-400 mb-1">Conversion Rate</div>
              <div className="text-2xl font-bold text-surface-900 font-heading">+67%</div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-green-500" />
                <span className="text-xs font-medium text-green-600">vs. last quarter</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
