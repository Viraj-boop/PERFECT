import { motion } from "framer-motion";
import { Check } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { whyChooseUs } from "@/data/siteData";

const WhyChooseUs = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-accent" />
            <span className="text-accent text-sm font-body tracking-[0.3em] uppercase">Why Us</span>
            <div className="w-12 h-px bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Why Choose <span className="italic text-gradient-gold">The Perfect</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {whyChooseUs.map((item, i) => (
            <AnimatedSection key={item} delay={i * 0.05}>
              <motion.div
                whileHover={{ x: 6 }}
                className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:border-accent/30 transition-colors duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Check size={14} className="text-accent" />
                </div>
                <span className="font-body text-sm text-foreground/90">{item}</span>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
