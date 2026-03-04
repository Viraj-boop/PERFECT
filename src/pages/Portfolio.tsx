import PortfolioGrid from "@/components/PortfolioGrid";
import CTABand from "@/components/CTABand";

const Portfolio = () => {
  return (
    <div className="pt-24">
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
          Our <span className="italic text-gradient-gold">Portfolio</span>
        </h1>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
          Explore our curated collection of luxury interior design projects across Nashik.
        </p>
      </div>
      <PortfolioGrid />
      <CTABand />
    </div>
  );
};

export default Portfolio;
