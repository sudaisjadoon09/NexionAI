import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Monitor, ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

/* Chat bubble component for demo */
function DemoChatBubble({
  type,
  message,
  delay,
}: {
  type: "bot" | "user";
  message: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`flex ${type === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
          type === "bot"
            ? "bg-surface-800 text-surface-200 rounded-bl-md"
            : "bg-primary-600 text-white rounded-br-md"
        }`}
      >
        {message}
      </div>
    </motion.div>
  );
}

export default function Demo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="demo" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-100/30 rounded-full blur-[200px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <Monitor className="w-3.5 h-3.5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">See It In Action</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 leading-tight mb-6">
            Watch How Nexion AI
            <br />
            <span className="gradient-text">Transforms Your Pipeline</span>
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto leading-relaxed">
            See a live demonstration of our AI chatbot engaging a prospect, qualifying them, and
            routing them to your team — all in under 60 seconds.
          </p>
        </AnimatedSection>

        {/* Video/Demo area */}
        <AnimatedSection delay={0.2}>
          <div className="relative max-w-5xl mx-auto">
            {/* Glow behind */}
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 via-accent-400/10 to-primary-600/20 rounded-3xl blur-2xl" />

            {/* Video container */}
            <div
              className="relative bg-surface-900 rounded-2xl overflow-hidden shadow-2xl shadow-surface-900/30 border border-surface-700/50 cursor-pointer group"
              onClick={() => setPlaying(!playing)}
            >
              {/* Aspect ratio container */}
              <div className="relative aspect-video">
                {!playing ? (
                  <>
                    {/* Thumbnail */}
                    <img
                      src="/images/hero-dashboard.png"
                      alt="Nexion AI Demo"
                      className="w-full h-full object-cover opacity-60"
                    />

                    {/* Play overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="relative mb-6">
                        {/* Ping effect */}
                        <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
                        <div className="relative flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-2xl group-hover:scale-110 transition-transform duration-300">
                          <Play className="w-8 h-8 text-surface-900 ml-1" />
                        </div>
                      </div>
                      <p className="text-white/80 text-sm font-medium">
                        Watch the 2-minute demo
                      </p>
                    </div>

                    {/* Bottom gradient */}
                    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-surface-900/80 to-transparent" />
                  </>
                ) : (
                  /* Demo chat simulation */
                  <div className="w-full h-full bg-surface-900 p-6 sm:p-8 flex items-center justify-center overflow-y-auto">
                    <div className="max-w-lg w-full space-y-4">
                      <DemoChatBubble
                        type="bot"
                        message="Welcome to Horizon Properties! I'm your AI assistant. Are you looking to buy, sell, or rent?"
                        delay={0}
                      />
                      <DemoChatBubble
                        type="user"
                        message="I'm looking to buy a 2-bedroom apartment in Dubai Marina, budget around 2M AED."
                        delay={0.8}
                      />
                      <DemoChatBubble
                        type="bot"
                        message="Great choice! I have 12 matching properties in Dubai Marina within your budget. Let me show you the top 3 based on value and availability. Would you like to schedule a viewing this week?"
                        delay={1.6}
                      />
                      <DemoChatBubble
                        type="user"
                        message="Yes, I'm available Thursday afternoon."
                        delay={2.4}
                      />
                      <DemoChatBubble
                        type="bot"
                        message="Done! I've booked viewings for 3 properties on Thursday at 2:00, 3:00, and 4:00 PM. Agent Sarah M. will meet you. Details sent to your email."
                        delay={3.2}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="flex justify-center mt-10">
              <a
                href="#cta"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all duration-300 shadow-lg shadow-primary-600/30 hover:shadow-xl hover:shadow-primary-600/40 hover:-translate-y-0.5"
              >
                Get a Personalized Demo
                <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
