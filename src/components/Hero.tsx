import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, Shield, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050505] text-[#f4f1ea]">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-500/20 rounded-full blur-[140px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-700/10 rounded-full blur-[120px]" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/10 border border-amber-500/30 rounded-full mb-8 text-amber-300 text-sm font-medium tracking-wide uppercase">
              Global Luxury Real Estate Automation
            </motion.div>

            <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-8">
              Elite Intelligence.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">For Global Real Estate.</span>
            </motion.h1>

            <motion.p initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="text-lg lg:text-xl text-neutral-300 leading-relaxed max-w-xl mb-10">
              Nexion AI delivers premium automation for luxury agencies across UAE, USA, and global markets. Capture, qualify, close — instantly.
            </motion.p>

            <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="flex gap-4 mb-14">
              <a href="#cta" className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-600 text-black font-extrabold rounded-xl shadow-[0_0_40px_rgba(245,158,11,0.35)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)] transition-all hover:-translate-y-1">Book Private Demo</a>
              <a href="#demo" className="px-8 py-4 border border-neutral-700 text-white font-semibold rounded-xl hover:border-amber-500/50 hover:bg-neutral-900 transition-all">Watch Showcase</a>
            </motion.div>
          </div>

          <motion.div initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} transition={{duration:0.9}} className="relative">
            <div className="rounded-3xl overflow-hidden border border-neutral-800 shadow-[0_0_100px_rgba(245,158,11,0.1)]">
              <img src="/images/hero-dashboard.png" alt="Luxury Dashboard" className="w-full h-auto" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
