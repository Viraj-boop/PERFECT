import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "./AnimatedSection";

const CTABand = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-accent/10 to-accent/5" />
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Let's Design Your{" "}
            <span className="italic text-gradient-gold">Dream Space</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto mb-10">
            Book a free site visit and get a complimentary 3D design consultation
            for your home or office in Nashik.
          </p>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 bg-accent text-accent-foreground px-10 py-5 rounded-full font-body font-semibold text-sm tracking-wider uppercase shadow-gold hover:shadow-none transition-all duration-500"
            >
              Book a Free Site Visit
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTABand;
