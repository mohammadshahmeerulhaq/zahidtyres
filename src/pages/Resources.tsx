import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Download, FileText, Book, Shield } from "lucide-react";

const resources = [
  {
    category: "Product Datasheets",
    icon: FileText,
    items: [
      { name: "BKT Earthmax Series Catalog", size: "2.4 MB", file: "/downloads/bkt-earthmax-catalog.pdf" },
      { name: "Solideal Material Handling Guide", size: "1.8 MB", file: "/downloads/solideal-guide.pdf" },
      { name: "Trelleborg Industrial Tyres", size: "3.1 MB", file: "/downloads/trelleborg-industrial.pdf" },
      { name: "Aichi Solid Rubber Specifications", size: "1.2 MB", file: "/downloads/aichi-specs.pdf" }
    ]
  },
  {
    category: "Technical Guides",
    icon: Book,
    items: [
      { name: "Tyre Selection Guide", size: "850 KB", file: "/downloads/selection-guide.pdf" },
      { name: "Maintenance Best Practices", size: "640 KB", file: "/downloads/maintenance-guide.pdf" },
      { name: "Load Index Reference Chart", size: "420 KB", file: "/downloads/load-index.pdf" },
      { name: "Tyre Pressure Guidelines", size: "380 KB", file: "/downloads/pressure-guide.pdf" }
    ]
  },
  {
    category: "Warranty Information",
    icon: Shield,
    items: [
      { name: "Standard Warranty Terms", size: "320 KB", file: "/downloads/warranty-terms.pdf" },
      { name: "Warranty Claim Form", size: "180 KB", file: "/downloads/warranty-form.pdf" },
      { name: "Product Registration Guide", size: "240 KB", file: "/downloads/registration-guide.pdf" }
    ]
  }
];

const Resources = () => {
  return (
    <>
      <Helmet>
        <title>Downloads & Resources - Technical Guides & Datasheets | Zahid Tyres</title>
        <meta name="description" content="Download product datasheets, technical guides, warranty information, and maintenance manuals for industrial tyres." />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Resources & Downloads</h1>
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
                            <span className="text-xs text-muted-foreground">{item.size}</span>
                          </div>
                          <h3 className="font-semibold mb-4">{item.name}</h3>
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-smooth"
                          >
                            <a href={item.file} download>
                              <Download className="mr-2 h-4 w-4" />
                              Download PDF
                            </a>
                          </Button>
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
                    Download our Tyre Selection Guide or contact our technical experts for personalized recommendations based on your application, load requirements, and operating conditions.
                  </p>
                </div>

                <div className="bg-card rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2">What warranty do your tyres come with?</h3>
                  <p className="text-muted-foreground">
                    All our tyres come with manufacturer warranties. Download the Standard Warranty Terms document above for complete details, or contact us for specific warranty information.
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
                <a href="tel:+922134311045">Call: +92 21 34311045</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Resources;
