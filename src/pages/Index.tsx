import Hero from "@/components/Hero";
import About from "@/components/About";
import ServicesGrid from "@/components/ServicesGrid";
import PortfolioGrid from "@/components/PortfolioGrid";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTABand from "@/components/CTABand";

const Index = () => {
  return (
    <>
      <Hero />
      <About />
      <ServicesGrid />
      <PortfolioGrid limit={6} />
      <Testimonials />
      <WhyChooseUs />
      <CTABand />
    </>
  );
};

export default Index;
