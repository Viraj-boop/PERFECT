import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { projects } from "@/data/siteData";

const categories = ["All", ...new Set(projects.map((p) => p.category))];

interface Props {
  limit?: number;
  showFilters?: boolean;
}

const PortfolioGrid = ({ limit, showFilters = true }: Props) => {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="py-24 md:py-32" id="portfolio">
      <div className="container mx-auto px-6">
        {showFilters && (
          <AnimatedSection className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-px bg-accent" />
              <span className="text-accent text-sm font-body tracking-[0.3em] uppercase">Portfolio</span>
              <div className="w-12 h-px bg-accent" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
              Our <span className="italic text-gradient-gold">Signature</span> Work
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-body tracking-wider transition-all duration-300 ${
                    active === cat
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>
        )}

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayed.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => setSelected(project)}
                className="group cursor-pointer relative aspect-[4/3] rounded-2xl overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={`${project.title} - Interior Design Project in Nashik`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-accent text-xs font-body tracking-wider uppercase mb-1">{project.category}</p>
                  <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                    {project.title}
                    <ArrowUpRight size={16} className="text-accent" />
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Detail Modal */}
        <AnimatePresence>
          {selected && (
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
                className="glass-strong rounded-2xl overflow-hidden max-w-2xl w-full shadow-luxury"
              >
                <div className="relative aspect-video">
                  <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-foreground hover:text-accent transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="p-8">
                  <p className="text-accent text-xs font-body tracking-wider uppercase mb-2">{selected.category}</p>
                  <h3 className="font-display text-2xl font-bold mb-3">{selected.title}</h3>
                  <p className="text-muted-foreground font-body text-sm mb-6 leading-relaxed">{selected.description}</p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { label: "Area", value: selected.area },
                      { label: "Budget", value: selected.budget },
                      { label: "Timeline", value: selected.timeline },
                    ].map((item) => (
                      <div key={item.label} className="text-center p-3 rounded-xl bg-secondary/50">
                        <p className="text-sm font-display font-semibold text-gradient-gold">{item.value}</p>
                        <p className="text-xs text-muted-foreground font-body mt-1">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default PortfolioGrid;
