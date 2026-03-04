import ContactForm, { ContactInfo } from "@/components/ContactForm";
import AnimatedSection from "@/components/AnimatedSection";

const Contact = () => {
  return (
    <div className="pt-24">
      <div className="container mx-auto px-6 py-16 text-center">
        <h1 className="font-display text-5xl md:text-6xl font-bold mb-4">
          Get In <span className="italic text-gradient-gold">Touch</span>
        </h1>
        <p className="text-muted-foreground font-body max-w-2xl mx-auto">
          Ready to transform your space? Reach out for a free consultation and 3D design visualization.
        </p>
      </div>

      <section className="pb-24 md:pb-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimatedSection>
              <ContactForm />
            </AnimatedSection>
            <ContactInfo />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
