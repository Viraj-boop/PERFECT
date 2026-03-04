import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { toast } from "sonner";

const projectTypes = [
  "Residential Interior",
  "Modular Kitchen",
  "Living Room",
  "Bedroom Styling",
  "Office / Commercial",
  "Custom Furniture",
  "Complete Home",
];

const budgetRanges = [
  "₹5L - ₹10L",
  "₹10L - ₹20L",
  "₹20L - ₹30L",
  "₹30L - ₹50L",
  "₹50L+",
];

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    toast.success("Thank you! We'll contact you within 24 hours.");
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-12 text-center"
      >
        <CheckCircle size={48} className="text-accent mx-auto mb-4" />
        <h3 className="font-display text-2xl font-bold mb-2">Thank You!</h3>
        <p className="text-muted-foreground font-body">
          We've received your inquiry. Our design team will contact you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 md:p-10 space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-body text-muted-foreground mb-2">Full Name *</label>
          <input
            required
            type="text"
            maxLength={100}
            className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-body text-muted-foreground mb-2">Phone Number *</label>
          <input
            required
            type="tel"
            maxLength={15}
            className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
            placeholder="+91 98765 43210"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-body text-muted-foreground mb-2">Project Type *</label>
        <select
          required
          className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-sm font-body text-foreground focus:outline-none focus:border-accent transition-colors"
        >
          <option value="">Select project type</option>
          {projectTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-body text-muted-foreground mb-2">Budget Range</label>
        <select className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-sm font-body text-foreground focus:outline-none focus:border-accent transition-colors">
          <option value="">Select budget range</option>
          {budgetRanges.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-body text-muted-foreground mb-2">Message</label>
        <textarea
          rows={4}
          maxLength={1000}
          className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors resize-none"
          placeholder="Tell us about your dream space..."
        />
      </div>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full bg-accent text-accent-foreground py-4 rounded-xl font-body font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:shadow-gold transition-all duration-300 disabled:opacity-70"
      >
        {loading ? (
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full" />
        ) : (
          <>
            <Send size={14} />
            Send Inquiry
          </>
        )}
      </motion.button>
    </form>
  );
};

export const ContactInfo = () => (
  <div className="space-y-8">
    <AnimatedSection>
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
        Let's <span className="italic text-gradient-gold">Connect</span>
      </h2>
      <p className="text-muted-foreground font-body leading-relaxed">
        Visit our studio or reach out for a free consultation. We'd love to hear about your project.
      </p>
    </AnimatedSection>

    <div className="space-y-6">
      {[
        { icon: Phone, label: "Call Us", value: "+91 98765 43210", href: "tel:+919876543210" },
        { icon: Mail, label: "Email Us", value: "info@theperfectinterior.in", href: "mailto:info@theperfectinterior.in" },
        { icon: MapPin, label: "Visit Us", value: "Near Fadol Mala, Ambad MIDC, Nashik, Maharashtra 422010" },
      ].map((item) => (
        <AnimatedSection key={item.label}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
              <item.icon size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-body text-muted-foreground mb-1">{item.label}</p>
              {item.href ? (
                <a href={item.href} className="font-body text-foreground hover:text-accent transition-colors">
                  {item.value}
                </a>
              ) : (
                <p className="font-body text-foreground text-sm">{item.value}</p>
              )}
            </div>
          </div>
        </AnimatedSection>
      ))}
    </div>

    {/* Google Map */}
    <AnimatedSection>
      <div className="rounded-2xl overflow-hidden border border-border h-64">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.073!2d73.7565!3d20.0175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb0b!2sAmbad+MIDC+Nashik!5e0!3m2!1sen!2sin!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="The Perfect Interior Design location - Ambad MIDC, Nashik"
        />
      </div>
    </AnimatedSection>
  </div>
);

export default ContactForm;
