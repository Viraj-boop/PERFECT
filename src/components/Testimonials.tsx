import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { testimonials } from "@/data/siteData";

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-accent" />
            <span className="text-accent text-sm font-body tracking-[0.3em] uppercase">Testimonials</span>
            <div className="w-12 h-px bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            What Our <span className="italic text-gradient-gold">Clients</span> Say
          </h2>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl p-8 md:p-12 text-center"
            >
              <Quote size={40} className="text-accent/30 mx-auto mb-6" />
              <p className="font-body text-lg md:text-xl leading-relaxed text-foreground/90 mb-8">
                "{testimonials[current].text}"
              </p>
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < testimonials[current].rating ? "text-accent fill-accent" : "text-muted-foreground"}
                  />
                ))}
              </div>
              <p className="font-display text-lg font-semibold">{testimonials[current].name}</p>
              <p className="text-sm text-muted-foreground font-body">{testimonials[current].project}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors">
              <ChevronLeft size={18} />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
