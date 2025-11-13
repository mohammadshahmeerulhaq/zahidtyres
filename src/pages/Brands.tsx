import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const brands = [
  {
    id: "bkt",
    name: "BKT",
    logo: "https://www.bkt-tires.com/themes/custom/bkt/logo.svg",
    tagline: "Growing Together",
    description: "Balkrishna Industries Limited (BKT) is one of the world's leading off-highway tire manufacturers. Known for their innovative approach and commitment to quality, BKT tyres are designed for extreme performance in rigid sites including mining, construction, and port operations.",
    specialties: [
      "Earthmover tyres for mining and quarrying",
      "Industrial tyres for material handling",
      "Port tyres for container handlers and reach stackers",
      "Agricultural tyres"
    ],
    website: "https://www.bkt-tires.com",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200"
  },
  {
    id: "solideal",
    name: "Solideal",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Camso_logo.svg/2560px-Camso_logo.svg.png",
    tagline: "Road Free Company",
    description: "Solideal, part of the Camso group, is a global leader in material handling tyres. They specialize in solid tyres, pneumatic tyres, and tracks for construction and industrial equipment. Their products are engineered for durability and performance in demanding environments.",
    specialties: [
      "Solid pneumatic-shaped tyres",
      "Forklift tyres",
      "Construction equipment tyres",
      "Press-on solid tyres"
    ],
    website: "https://www.camso.co",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200"
  },
  {
    id: "aichi",
    name: "Aichi",
    logo: "https://via.placeholder.com/200x80/0A3D62/FFFFFF?text=AICHI",
    tagline: "Japanese Quality Excellence",
    description: "Aichi Tire Industry Co., Ltd. is a renowned Japanese manufacturer of solid rubber tyres. With decades of experience, Aichi produces high-quality solid tyres known for their exceptional durability and performance in material handling and industrial applications.",
    specialties: [
      "Solid rubber tyres",
      "Press-on band solid tyres",
      "Industrial forklift tyres",
      "Material handling equipment tyres"
    ],
    website: "http://www.aichi-tire.co.jp",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=1200"
  },
  {
    id: "trelleborg",
    name: "Trelleborg",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Trelleborg_AB_logo.svg/2560px-Trelleborg_AB_logo.svg.png",
    tagline: "Engineering Excellence",
    description: "Trelleborg Wheel Systems is a leading global supplier of tyres and complete wheel systems for material handling equipment. Their products combine Swedish engineering excellence with innovative technologies to deliver superior performance and long service life.",
    specialties: [
      "Material handling solid tyres",
      "Pneumatic industrial tyres",
      "Port and terminal tyres",
      "Advanced wheel systems"
    ],
    website: "https://www.trelleborg.com/wheels",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200"
  }
];

const Brands = () => {
  return (
    <>
      <Helmet>
        <title>Our Brands - BKT, Solideal, Aichi, Trelleborg | Zahid Tyres</title>
        <meta name="description" content="Authorized distributor of world-leading tyre brands: BKT, Solideal, Aichi, and Trelleborg. Premium industrial and off-road tyres in Pakistan." />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Brands</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl">
              As authorized distributors, we bring you the world's most trusted tyre manufacturers
            </p>
          </div>
        </section>

        {/* Brands */}
        {brands.map((brand, index) => (
          <section
            key={brand.id}
            id={brand.id}
            className={`section-padding ${index % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
          >
            <div className="section-container">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="bg-white p-6 rounded-lg mb-6 inline-block shadow-elegant">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} Logo`}
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <h2 className="text-3xl font-bold mb-2">{brand.name}</h2>
                  <p className="text-secondary font-semibold mb-4">{brand.tagline}</p>
                  <p className="text-lg mb-6 text-muted-foreground">{brand.description}</p>

                  <div className="mb-6">
                    <h3 className="font-semibold text-lg mb-3">Specialties:</h3>
                    <ul className="space-y-2">
                      {brand.specialties.map((specialty, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary mt-1">✓</span>
                          <span>{specialty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild size="lg">
                      <Link to={`/products?brand=${brand.name}`}>View Products</Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <a href={brand.website} target="_blank" rel="noopener noreferrer">
                        Visit Website
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elegant">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-container text-center">
            <h2 className="text-3xl font-bold mb-4">Need Help Choosing the Right Brand?</h2>
            <p className="text-lg text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              Our experts can help you select the perfect tyre for your specific application
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link to="/contact">Contact Our Experts</Link>
            </Button>
          </div>
        </section>
      </main>
    </>
  );
};

export default Brands;
