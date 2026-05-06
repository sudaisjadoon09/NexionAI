import { Star, Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    name: "Khalid Al-Rashid",
    role: "Managing Director",
    company: "Emirates Premier Properties",
    location: "Dubai, UAE",
    image: "/images/testimonial-1.jpg",
    quote:
      "Nexion AI transformed how we handle leads. Our response time went from 4 hours to under 30 seconds. We closed 23 additional deals in the first quarter alone — that's over AED 8 million in extra revenue.",
    metric: "23 extra deals",
    metricLabel: "in first quarter",
  },
  {
    name: "Victoria Ashworth",
    role: "Head of Operations",
    company: "Crown & Associates",
    location: "London, UK",
    image: "/images/testimonial-2.jpg",
    quote:
      "We were skeptical about AI chatbots, but Nexion proved us wrong completely. The qualification accuracy is remarkable — our agents now only spend time with serious, pre-qualified buyers. It's been a complete game-changer for our team.",
    metric: "67% increase",
    metricLabel: "in qualified leads",
  },
  {
    name: "Robert Chen",
    role: "CEO & Founder",
    company: "Pacific Coast Realty",
    location: "Los Angeles, USA",
    image: "/images/testimonial-3.jpg",
    quote:
      "The automated follow-up system alone paid for the entire platform within the first month. We're capturing leads from our website at 3x the previous rate, and our agents love that the CRM updates happen automatically.",
    metric: "3x lead capture",
    metricLabel: "rate improvement",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-100/30 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent-400/10 rounded-full blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <Star className="w-3.5 h-3.5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">Testimonials</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 leading-tight mb-6">
            Trusted by Top Agencies
            <br />
            <span className="gradient-text">Across the Globe</span>
          </h2>
          <p className="text-lg text-surface-500 max-w-2xl mx-auto leading-relaxed">
            Don't take our word for it. Hear from real estate leaders who are already
            seeing transformative results with Nexion AI.
          </p>
        </AnimatedSection>

        {/* Testimonial cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="group relative h-full bg-white rounded-2xl p-8 border border-surface-100 hover:border-surface-200 shadow-sm hover:shadow-xl transition-all duration-500">
                {/* Quote icon */}
                <div className="mb-6">
                  <Quote className="w-10 h-10 text-primary-100" />
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>

                {/* Quote text */}
                <p className="text-surface-600 leading-relaxed mb-8 text-[15px]">
                  "{testimonial.quote}"
                </p>

                {/* Metric highlight */}
                <div className="px-4 py-3 bg-primary-50/60 rounded-xl mb-8 border border-primary-100">
                  <span className="text-lg font-bold text-primary-700 font-heading">
                    {testimonial.metric}
                  </span>
                  <span className="text-sm text-primary-500 ml-2">
                    {testimonial.metricLabel}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-surface-100">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-surface-100"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-semibold text-surface-900 text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-surface-400">
                      {testimonial.role}, {testimonial.company}
                    </div>
                    <div className="text-xs text-surface-400 mt-0.5">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
