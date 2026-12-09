import { Link } from "react-router-dom";

const brands = [
  {
    name: "BKT",
    logo: "/BKT LOGO.jpg",
    description: "Extreme Performance for Rigid Sites",
    category: "Earthmover, Industrial & Port Tyres"
  },
  {
    name: "Solideal",
    logo: "/Solideal Logo.jpg",
    description: "Road Free Company",
    category: "Construction High Performance Tyres"
  },
  {
    name: "Aichi",
    logo: "/Aichi Logo.jpg",
    description: "Japanese Solid Rubber Tyres",
    category: "Premium Material Handling"
  },
  {
    name: "Trelleborg",
    logo: "/Trelleborg Logo.jpg",
    description: "Material Handling Excellence",
    category: "Solid & Pneumatic Tyres"
  }
];

const BrandLogos = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted Brands</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            As authorized distributors, we bring you the world's leading tyre brands for industrial applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              to={`/brands#${brand.name.toLowerCase()}`}
              className="bg-card rounded-lg p-6 shadow-elegant hover:shadow-glow transition-smooth group"
            >
              <div className="h-20 flex items-center justify-center mb-4 bg-card rounded p-4">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <h3 className="font-bold text-lg mb-2 text-center group-hover:text-primary transition-smooth">
                {brand.name}
              </h3>
              <p className="text-sm font-medium text-center text-muted-foreground mb-1">
                {brand.description}
              </p>
              <p className="text-xs text-center text-muted-foreground">
                {brand.category}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;
