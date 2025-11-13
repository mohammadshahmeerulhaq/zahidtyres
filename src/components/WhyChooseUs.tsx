import { Award, Clock, Shield, Truck, Users, Wrench } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "60+ Years Experience",
    description: "Serving industries since 1960 with unmatched expertise"
  },
  {
    icon: Award,
    title: "Certified Brands",
    description: "Authorized distributor of world-leading tyre manufacturers"
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description: "Premium quality tyres with manufacturer warranties"
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Efficient logistics and timely delivery across Pakistan"
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Technical consultation and after-sales service"
  },
  {
    icon: Wrench,
    title: "Custom Solutions",
    description: "Tailored tyre solutions for your specific needs"
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Zahid Tyres</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            When you think about quality tyres and safe workplace, think about Zahid Ali & Co.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-card rounded-lg p-6 shadow-elegant hover:shadow-glow transition-smooth group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  <Icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-smooth" />
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
