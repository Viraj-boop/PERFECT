import ServicesGrid from "@/components/ServicesGrid";
import CTABand from "@/components/CTABand";

const Services = () => {
  return (
    <div className="pt-24">
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
          Our <span className="italic text-gradient-gold">Services</span>
        </h1>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
          Comprehensive interior design solutions for homes, offices, and commercial spaces in Nashik.
        </p>
      </div>
      <ServicesGrid />
      <CTABand />
    </div>
  );
};

export default Services;
