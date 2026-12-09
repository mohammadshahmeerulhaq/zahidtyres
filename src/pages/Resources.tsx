import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { FileText, Book, Shield } from "lucide-react";

const resources = [
  {
    category: "Product Information",
    icon: FileText,
    items: [
      { name: "BKT Earthmover and Port Tyres", detail: "Container, grader, rock grip and earthmover ranges" },
      { name: "Solideal Construction Tyres", detail: "LME3, RM E3, SL G2, SM C1 and TM R4 ranges" },
      { name: "Trelleborg Material Handling Tyres", detail: "Elite XP, Pit Stop Line, T900, TR 900 and T-800" },
      { name: "Aichi Solid Rubber Tyres", detail: "ME 310, snow, Softone, color tire and Cary Ace" }
    ]
  },
  {
    category: "Technical Support",
    icon: Book,
    items: [
      { name: "Tyre Selection", detail: "Recommendations based on equipment and working conditions" },
      { name: "Stock Availability", detail: "Popular earthmover, MPT and solid rubber sizes held in stock" },
      { name: "Principal Technical Support", detail: "Manufacturer-backed technical guidance for difficult applications" },
      { name: "Customer Supply Support", detail: "Assistance for government, semi-government and industrial supply jobs" }
    ]
  },
  {
    category: "Company Services",
    icon: Shield,
    items: [
      { name: "Import and Supply", detail: "Off-the-road, industrial truck and solid rubber tyre supply" },
      { name: "Local Delivery", detail: "Stocked tyres supplied promptly to valuable customers" },
      { name: "Application Consultation", detail: "Matching tyre types to environment and operating conditions" }
    ]
  }
];

const Resources = () => {
  return (
    <>
      <Helmet>
        <title>Resources & Support | Zahid Tyres</title>
        <meta name="description" content="Product information, stock availability and technical support from Zahid Ali & Co." />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Resources & Support</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl">
              Access technical documentation, product specifications, and helpful guides
            </p>
          </div>
        </section>

        {/* Resources */}
        <section className="section-padding">
          <div className="section-container">
            <div className="space-y-12">
              {resources.map((section) => {
                const Icon = section.icon;
                return (
                  <div key={section.category}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h2 className="text-2xl font-bold">{section.category}</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {section.items.map((item) => (
                        <div
                          key={item.name}
                          className="bg-card rounded-lg p-6 shadow-elegant hover:shadow-glow transition-smooth group"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <FileText className="h-8 w-8 text-primary group-hover:text-secondary transition-smooth" />
                          </div>
                          <h3 className="font-semibold mb-4">{item.name}</h3>
                          <p className="text-sm text-muted-foreground">{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-muted/30">
          <div className="section-container">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
              
              <div className="space-y-6">
                <div className="bg-card rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">How do I choose the right tyre for my equipment?</h3>
                  <p className="text-muted-foreground">
                    Contact our team for recommendations based on your equipment, tyre size, load requirements and operating conditions.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">What warranty do your tyres come with?</h3>
                  <p className="text-muted-foreground">
                    Warranty terms vary by manufacturer and product. Contact us with the tyre model and application so we can confirm the applicable terms.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">Do you provide technical support?</h3>
                  <p className="text-muted-foreground">
                    Yes! Our experienced team provides comprehensive technical consultation including tyre selection, maintenance guidance, and troubleshooting support. Contact us anytime during business hours.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">Can I get custom tyre solutions?</h3>
                  <p className="text-muted-foreground">
                    Absolutely. We work with our manufacturing partners to provide custom solutions for unique applications. Share your requirements with us for a tailored recommendation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="section-container text-center">
            <h2 className="text-3xl font-bold mb-4">Need More Information?</h2>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Can't find what you're looking for? Our team is here to help with any questions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                <a href="/contact">Contact Us</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="tel:+922132633557">Call: (92-21) 32633557</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Resources;
