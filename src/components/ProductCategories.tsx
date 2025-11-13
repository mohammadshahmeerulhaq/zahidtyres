import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  {
    title: "Earth-Mover Tyres",
    description: "Heavy-duty tyres for mining, quarrying, and construction equipment",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800",
    link: "/products?category=earthmover"
  },
  {
    title: "Forklift Tyres",
    description: "Solid and pneumatic tyres for material handling equipment",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800",
    link: "/products?category=forklift"
  },
  {
    title: "Port & Container Tyres",
    description: "Specialized tyres for port equipment and container handlers",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=800",
    link: "/products?category=port"
  },
  {
    title: "Solid Rubber Tyres",
    description: "Puncture-proof solid tyres for industrial applications",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800",
    link: "/products?category=solid"
  }
];

const ProductCategories = () => {
  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Product Categories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our comprehensive range of industrial tyres for various applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <Link
              key={category.title}
              to={category.link}
              className="group relative overflow-hidden rounded-lg shadow-elegant hover:shadow-glow transition-smooth"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                <p className="text-white/90 mb-4">{category.description}</p>
                <Button 
                  variant="secondary" 
                  size="sm"
                  className="group-hover:bg-secondary/90"
                >
                  View Products
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
