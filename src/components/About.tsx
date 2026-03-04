import AnimatedSection from "./AnimatedSection";
import { studioImg } from "@/data/siteData";

const stats = [
  { value: "100+", label: "Projects Delivered" },
  { value: "5+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "100%", label: "Turnkey Solutions" },
];

const About = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden" id="about">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <AnimatedSection>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-luxury">
                <img
                  src={studioImg}
                  alt="The Perfect Interior Design Studio, Nashik"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 glass rounded-xl p-6 shadow-gold">
                <p className="text-3xl font-display font-bold text-gradient-gold">5+</p>
                <p className="text-sm text-muted-foreground font-body">Years of Excellence</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.2}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-accent" />
              <span className="text-accent text-sm font-body tracking-[0.3em] uppercase">
                About Us
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Crafting Luxury,{" "}
              <span className="italic text-gradient-gold">One Space</span> at a Time
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              The Perfect Interior Design & Home Decor is a family-owned studio
              based in Ambad MIDC, Nashik. With over 5 years of expertise and
              100+ successful projects, we specialize in creating bespoke luxury
              interiors that reflect your personality and lifestyle.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed mb-10">
              From conceptualization to execution, we handle every detail — premium
              materials, Italian finishes, custom furniture, and smart home
              integration — delivering turnkey solutions for homes and offices
              across Nashik.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-secondary/50">
                  <p className="text-2xl md:text-3xl font-display font-bold text-gradient-gold">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground font-body mt-1 tracking-wider uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
