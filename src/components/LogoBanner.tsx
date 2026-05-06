import AnimatedSection from "./AnimatedSection";

/* Simple trust bar with text-based "logos" styled as brands */
const brands = [
  "Emirates Properties",
  "Crown Realty",
  "Pacific Estates",
  "Horizon Group",
  "Atlas Real Estate",
  "Pinnacle Homes",
];

export default function LogoBanner() {
  return (
    <section className="relative py-16 bg-white border-y border-surface-100">
      <div className="mx-auto max-w-7xl px-6">
        <AnimatedSection>
          <p className="text-center text-sm font-medium text-surface-400 uppercase tracking-widest mb-10">
            Trusted by leading real estate agencies worldwide
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {brands.map((brand, i) => (
              <div
                key={i}
                className="font-heading text-lg font-semibold text-surface-300 hover:text-surface-400 transition-colors duration-300 select-none"
              >
                {brand}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
