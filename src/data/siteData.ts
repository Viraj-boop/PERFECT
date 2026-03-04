import heroImg from "@/assets/hero-interior.jpg";
import kitchenImg from "@/assets/portfolio-kitchen.jpg";
import bedroomImg from "@/assets/portfolio-bedroom.jpg";
import livingImg from "@/assets/portfolio-living.jpg";
import officeImg from "@/assets/portfolio-office.jpg";
import bathroomImg from "@/assets/portfolio-bathroom.jpg";
import diningImg from "@/assets/portfolio-dining.jpg";
import studioImg from "@/assets/about-studio.jpg";

export { heroImg, studioImg };

export const services = [
  {
    id: "residential",
    title: "Residential Interior Design",
    description: "Complete home transformations with luxury finishes, custom furniture, and curated aesthetics tailored to your lifestyle.",
    icon: "Home",
    features: ["Space Planning", "Material Selection", "3D Visualization", "Turnkey Execution"],
  },
  {
    id: "modular-kitchen",
    title: "Modular Kitchen Design",
    description: "Functional, elegant kitchens with premium hardware, soft-close systems, and Italian-inspired designs.",
    icon: "ChefHat",
    features: ["Ergonomic Layout", "Premium Hardware", "Granite/Quartz Tops", "Built-in Appliances"],
  },
  {
    id: "living-room",
    title: "Living Room Makeovers",
    description: "Statement living spaces with designer furniture, ambient lighting, and sophisticated color palettes.",
    icon: "Sofa",
    features: ["Custom Furniture", "Ambient Lighting", "Accent Walls", "Art Curation"],
  },
  {
    id: "bedroom",
    title: "Bedroom Styling",
    description: "Serene, luxurious bedrooms with walk-in wardrobes, plush textures, and mood lighting.",
    icon: "Bed",
    features: ["Walk-in Wardrobes", "False Ceiling", "Mood Lighting", "Premium Upholstery"],
  },
  {
    id: "office",
    title: "Office & Commercial",
    description: "Professional workspaces that inspire productivity with ergonomic design and brand-aligned interiors.",
    icon: "Building2",
    features: ["Brand Integration", "Ergonomic Design", "Conference Rooms", "Reception Areas"],
  },
  {
    id: "custom-furniture",
    title: "Custom Furniture",
    description: "Bespoke furniture pieces crafted to your exact specifications using premium materials.",
    icon: "Armchair",
    features: ["Italian Finishes", "Custom Dimensions", "Premium Wood", "Lifetime Warranty"],
  },
];

export const projects = [
  {
    id: 1,
    title: "The Luxe Villa",
    category: "Residential",
    image: heroImg,
    area: "3,500 sq ft",
    budget: "₹25L - ₹30L",
    timeline: "4 months",
    description: "A complete luxury villa transformation featuring Italian marble, custom woodwork, and designer lighting throughout.",
  },
  {
    id: 2,
    title: "Modern Kitchen Paradise",
    category: "Kitchen",
    image: kitchenImg,
    area: "250 sq ft",
    budget: "₹12L - ₹15L",
    timeline: "6 weeks",
    description: "Premium modular kitchen with dark walnut finishes, marble backsplash, and integrated smart appliances.",
  },
  {
    id: 3,
    title: "Serene Master Bedroom",
    category: "Bedroom",
    image: bedroomImg,
    area: "400 sq ft",
    budget: "₹8L - ₹10L",
    timeline: "3 weeks",
    description: "Elegant master suite with charcoal accent wall, gold fixtures, and custom walk-in wardrobe.",
  },
  {
    id: 4,
    title: "Contemporary Living",
    category: "Living Room",
    image: livingImg,
    area: "600 sq ft",
    budget: "₹15L - ₹18L",
    timeline: "5 weeks",
    description: "Warm, inviting living space with velvet furnishings, abstract art, and a statement gold coffee table.",
  },
  {
    id: 5,
    title: "Executive Office Suite",
    category: "Office",
    image: officeImg,
    area: "1,200 sq ft",
    budget: "₹20L - ₹25L",
    timeline: "8 weeks",
    description: "Premium corporate office with dark wood paneling, gold accents, and ergonomic executive furniture.",
  },
  {
    id: 6,
    title: "Spa-Inspired Bathroom",
    category: "Bathroom",
    image: bathroomImg,
    area: "120 sq ft",
    budget: "₹6L - ₹8L",
    timeline: "3 weeks",
    description: "Calacatta marble bathroom with freestanding tub, gold fixtures, and backlit mirror.",
  },
  {
    id: 7,
    title: "Grand Dining Experience",
    category: "Dining",
    image: diningImg,
    area: "350 sq ft",
    budget: "₹10L - ₹12L",
    timeline: "4 weeks",
    description: "Dramatic dining room with sculptural chandelier, marble flooring, and custom dining set.",
  },
  {
    id: 8,
    title: "Penthouse Living",
    category: "Residential",
    image: heroImg,
    area: "4,200 sq ft",
    budget: "₹45L - ₹50L",
    timeline: "6 months",
    description: "Full penthouse interior with panoramic views, double-height ceilings, and bespoke everything.",
  },
];

export const testimonials = [
  {
    name: "Rajesh & Priya Sharma",
    project: "3BHK Villa, Nashik",
    rating: 5,
    text: "The Perfect Interior transformed our home beyond imagination. Every detail was meticulously planned and executed with premium quality materials.",
  },
  {
    name: "Dr. Anand Kulkarni",
    project: "Clinic Interior, Ambad",
    rating: 5,
    text: "Professional team, on-time delivery, and the quality of work is outstanding. Our clinic looks world-class thanks to their expertise.",
  },
  {
    name: "Sneha & Vikram Patil",
    project: "Modular Kitchen, Nashik",
    rating: 5,
    text: "Best modular kitchen designers in Nashik! The functionality and aesthetics are perfectly balanced. Highly recommend their services.",
  },
  {
    name: "Amit Deshmukh",
    project: "Office Interior, MIDC",
    rating: 4,
    text: "They understood our brand perfectly and created a workspace that inspires our team every day. Excellent craftsmanship.",
  },
];

export const whyChooseUs = [
  "100+ Successful Projects Delivered",
  "5+ Years of Family-Owned Expertise",
  "Free 3D Design Visualization",
  "Premium Materials & Italian Finishes",
  "On-Time Project Delivery Guaranteed",
  "Turnkey Solutions from Design to Execution",
  "Post-Installation Support & Warranty",
  "Transparent Pricing, No Hidden Costs",
];
