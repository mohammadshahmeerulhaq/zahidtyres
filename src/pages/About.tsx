import { Helmet } from "react-helmet";
import { Award, Clock, Globe, Shield, Target, Users } from "lucide-react";

const About = () => {
  const timeline = [
    { year: "1960", event: "Company founded by Zahid Ali" },
    { year: "1965", event: "Started the earthmover tyre business" },
    { year: "Present", event: "Specialist importer for off-the-road and solid rubber tyres in Pakistan" }
  ];

  const values = [
    {
      icon: Shield,
      title: "Quality First",
      description: "We never compromise on quality, ensuring every tyre meets international standards"
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your safety and satisfaction are at the heart of everything we do"
    },
    {
      icon: Target,
      title: "Industry Expertise",
      description: "Six decades of experience in understanding your unique requirements"
    },
    {
      icon: Globe,
      title: "Trusted Partnerships",
      description: "Authorized distribution of world's leading tyre manufacturers"
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - 60+ Years of Tyre Excellence | Zahid Ali & Co.</title>
        <meta name="description" content="Established in 1960, Zahid Ali & Co. is Pakistan's trusted importer and distributor of premium industrial tyres. Our mission: quality, safety, and timely delivery." />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/product-images/about-equipment.jpg')",
            }}
          >
            <div className="absolute inset-0 gradient-hero" />
          </div>
          <div className="relative z-10 section-container text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Zahid Ali & Co.</h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
              Serving Pakistan's industries with premium tyres since 1960
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="section-padding">
          <div className="section-container">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold">Our Story</h2>
              </div>
              
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded in 1960 by Zahid Ali, <strong className="text-foreground">Zahid Ali & Co.</strong> began as a small import business with a vision to bring world-class tyres to Pakistan's growing industrial sector. Over six decades, we have grown into one of the country's most trusted names in off-road and industrial tyres.
                </p>
                <p>
                  As <strong className="text-foreground">Importers, Exporters & Representatives</strong>, we have built lasting partnerships with the world's leading tyre manufacturers including BKT, Solideal, Trelleborg, and Aichi. These relationships allow us to offer our customers the latest technology and highest quality products.
                </p>
                <p>
                  Today, we serve diverse industries across Pakistan - from ports and mining operations to construction sites and warehouses. Our commitment remains unchanged: <strong className="text-foreground">to deliver the best quality tyres as per working conditions and ensure timely delivery</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-muted/30">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="bg-card p-8 rounded-lg shadow-elegant">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To deliver the best quality tyres as per the working condition and ensure timely delivery of cargo at their destination, prioritizing workplace safety above all.
                </p>
              </div>

              <div className="bg-card p-8 rounded-lg shadow-elegant">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  <em>"When our customers think about Zahid Ali & Co., it's important to think about the safe workplace which is our winning point."</em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding">
          <div className="section-container">
            <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="flex gap-6">
                    <div className="flex-shrink-0 w-24 text-right">
                      <span className="text-2xl font-bold text-primary">{item.year}</span>
                    </div>
                    <div className="flex-grow border-l-2 border-primary/20 pl-6 pb-8">
                      <div className="relative">
                        <div className="absolute -left-[31px] w-4 h-4 rounded-full bg-primary" />
                        <p className="text-lg">{item.event}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-container">
            <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="text-center">
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-primary-foreground/80">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="section-padding">
          <div className="section-container text-center">
            <h2 className="text-3xl font-bold mb-6">Authorized Distributor</h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              We are proud to be the authorized distributor of world-leading tyre brands in Pakistan
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12">
              {[
                { name: "BKT", logo: "/BKT LOGO.jpg" },
                { name: "Solideal", logo: "/Solideal Logo.jpg" },
                { name: "Trelleborg", logo: "/Trelleborg Logo.jpg" },
                { name: "Aichi", logo: "/Aichi Logo.jpg" },
              ].map((brand) => (
                <img
                  key={brand.name}
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  className="h-16 w-36 object-contain"
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;
