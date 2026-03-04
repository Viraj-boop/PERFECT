import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex flex-col mb-4">
              <span className="font-display text-xl font-bold text-gradient-gold tracking-wider">The Perfect</span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-body">Interior Design & Home Decor</span>
            </Link>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              Nashik's premier luxury interior design studio. Transforming spaces into timeless experiences since 2019.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
            <div className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "Services", path: "/services" },
                { label: "Portfolio", path: "/portfolio" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="block text-sm text-muted-foreground font-body hover:text-accent transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-sm tracking-wider uppercase">Services</h4>
            <div className="space-y-3">
              {["Residential Interior", "Modular Kitchen", "Living Room", "Bedroom Styling", "Office Interior", "Custom Furniture"].map((s) => (
                <p key={s} className="text-sm text-muted-foreground font-body">{s}</p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4 text-sm tracking-wider uppercase">Contact</h4>
            <div className="space-y-4">
              <a href="tel:+919876543210" className="flex items-center gap-3 text-sm text-muted-foreground font-body hover:text-accent transition-colors">
                <Phone size={14} className="text-accent" /> +91 98765 43210
              </a>
              <a href="mailto:info@theperfectinterior.in" className="flex items-center gap-3 text-sm text-muted-foreground font-body hover:text-accent transition-colors">
                <Mail size={14} className="text-accent" /> info@theperfectinterior.in
              </a>
              <div className="flex items-start gap-3 text-sm text-muted-foreground font-body">
                <MapPin size={14} className="text-accent mt-0.5 flex-shrink-0" />
                Near Fadol Mala, Ambad MIDC, Nashik, Maharashtra, India
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-body">
            © {new Date().getFullYear()} The Perfect Interior Design & Home Decor. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-body">
            Best Interior Designer in Nashik | Ambad MIDC
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
