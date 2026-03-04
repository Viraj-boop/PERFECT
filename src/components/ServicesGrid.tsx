import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, ChefHat, Sofa, Bed, Building2, Armchair, X, Check } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { services } from "@/data/siteData";

const iconMap: Record<string, React.ElementType> = {
  Home, ChefHat, Sofa, Bed, Building2, Armchair,
};

const ServicesGrid = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedService = services.find((s) => s.id === selected);

  return (
    <section className="py-24 md:py-32 bg-secondary/30" id="services">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-accent" />
            <span className="text-accent text-sm font-body tracking-[0.3em] uppercase">
              Our Services
            </span>
            <div className="w-12 h-px bg-accent" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            What We <span className="italic text-gradient-gold">Create</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            From modular kitchens to complete home interiors, we deliver premium design solutions tailored to your vision and budget.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <AnimatedSection key={service.id} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  onClick={() => setSelected(service.id)}
                  className="group cursor-pointer bg-card border border-border rounded-2xl p-8 hover:border-accent/30 hover:shadow-gold transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Service Detail Modal */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-strong rounded-2xl p-8 max-w-lg w-full shadow-luxury"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                    {(() => {
                      const Icon = iconMap[selectedService.icon];
                      return <Icon className="text-accent" size={24} />;
                    })()}
                  </div>
                  <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                    <X size={20} />
                  </button>
                </div>
                <h3 className="font-display text-2xl font-bold mb-3">
                  {selectedService.title}
                </h3>
                <p className="text-muted-foreground font-body mb-6 leading-relaxed">
                  {selectedService.description}
                </p>
                <div className="space-y-3">
                  {selectedService.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <Check size={16} className="text-accent flex-shrink-0" />
                      <span className="text-sm font-body text-foreground/80">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ServicesGrid;
