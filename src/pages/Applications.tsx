import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Factory, Boxes, Construction, Mountain } from "lucide-react";

const applications = [
  {
    id: "ports",
    icon: Boxes,
    title: "Ports & Terminals",
    description: "Specialized tyres for container handlers, reach stackers, and terminal tractors operating in demanding port environments.",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1200",
    challenges: [
      "Heavy loads and continuous operation",
      "Minimal downtime requirements",
      "High speed and maneuverability needs",
      "Aggressive operational surfaces"
    ],
    solutions: [
      "BKT and Trelleborg port tyres with reinforced sidewalls",
      "Heat-resistant compounds for extended service life",
      "Low rolling resistance for fuel efficiency",
      "Premium solid options for puncture-free operation"
    ]
  },
  {
    id: "mining",
    icon: Mountain,
    title: "Mining & Quarrying",
    description: "Heavy-duty tyres designed to withstand extreme conditions in mining and quarrying operations.",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200",
    challenges: [
      "Severe cut and puncture hazards",
      "Abrasive and rocky terrain",
      "Heavy loads and long hauls",
      "High heat generation"
    ],
    solutions: [
      "BKT Earthmax series with extra-deep tread",
      "Cut-resistant compounds and reinforced construction",
      "Optimized heat dissipation technology",
      "Extended service life in harsh conditions"
    ]
  },
  {
    id: "construction",
    icon: Construction,
    title: "Construction",
    description: "Reliable tyres for loaders, excavators, and backhoes working on construction sites.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200",
    challenges: [
      "Mixed surface conditions",
      "Variable load requirements",
      "Frequent start-stop operations",
      "Sharp debris and objects"
    ],
    solutions: [
      "Solideal construction-grade tyres",
      "Versatile tread patterns for multiple surfaces",
      "Reinforced sidewalls for impact resistance",
      "Options for both pneumatic and solid tyres"
    ]
  },
  {
    id: "industrial",
    icon: Factory,
    title: "Industrial & Warehousing",
    description: "Material handling tyres for forklifts, pallet trucks, and warehouse equipment.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200",
    challenges: [
      "Indoor floor protection requirements",
      "High maneuverability needs",
      "Extended operational hours",
      "Quiet operation requirements"
    ],
    solutions: [
      "Aichi solid rubber tyres - puncture-proof",
      "Trelleborg Elite XP for smooth indoor operation",
      "Non-marking compounds available",
      "Extended service intervals"
    ]
  }
];

const Applications = () => {
  return (
    <>
      <Helmet>
        <title>Industries & Applications - Mining, Ports, Construction | Zahid Tyres</title>
        <meta name="description" content="Tyre solutions for ports, mining, construction, and industrial applications. Expert consultation for your specific operational needs." />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Industries We Serve</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl">
              Specialized tyre solutions tailored to the unique challenges of each industry
            </p>
          </div>
        </section>

        {/* Applications */}
        {applications.map((app, index) => {
          const Icon = app.icon;
          return (
            <section
              key={app.id}
              id={app.id}
              className={`section-padding ${index % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
            >
              <div className="section-container">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}>
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">{app.title}</h2>
                    <p className="text-lg text-muted-foreground mb-6">{app.description}</p>

                    <div className="mb-6">
                      <h3 className="font-semibold text-lg mb-3">Industry Challenges:</h3>
                      <ul className="space-y-2">
                        {app.challenges.map((challenge, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-secondary mt-1">▸</span>
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="font-semibold text-lg mb-3">Our Solutions:</h3>
                      <ul className="space-y-2">
                        {app.solutions.map((solution, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-primary mt-1">✓</span>
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                      <Link to="/contact">Request Consultation</Link>
                    </Button>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elegant">
                      <img
                        src={app.image}
                        alt={app.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        {/* CTA */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-container text-center">
            <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
            <p className="text-lg text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              Our technical experts can analyze your specific requirements and recommend the optimal tyre solution
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">Get Expert Advice</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                <Link to="/products">Browse All Products</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Applications;
