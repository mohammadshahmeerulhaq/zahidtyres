import { useState } from "react";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Loader2, UserRound } from "lucide-react";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      companyName: formData.get("companyName"),
      contactPerson: formData.get("contactPerson"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      application: formData.get("application"),
      tyreModel: formData.get("tyreModel"),
      quantity: formData.get("quantity"),
      message: formData.get("message"),
    };

    const subject = encodeURIComponent(`Tyre Quote Request from ${data.companyName || "Website Visitor"}`);
    const body = encodeURIComponent(
      `Company: ${data.companyName}\nContact Person: ${data.contactPerson}\nPhone: ${data.phone}\nEmail: ${data.email}\nApplication: ${data.application}\nTyre Model/Size: ${data.tyreModel}\nQuantity: ${data.quantity}\n\nAdditional Details:\n${data.message}`
    );

    window.location.href = `mailto:info@zahidtyres.com?subject=${subject}&body=${body}`;
    setLoading(false);
    toast({
      title: "Quote request ready",
      description: "Your email app will open with the quote details.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Request Quote | Zahid Tyres Pakistan</title>
        <meta name="description" content="Contact Zahid Ali & Co. for tyre quotes and inquiries. Call (92-21) 32633557 or email zahidtyres@gmail.com. Karachi, Pakistan." />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl">
              Get in touch with our experts for quotes, technical consultation, or any inquiries
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
                  
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Address</h3>
                        <p className="text-muted-foreground">
                          1st Floor, 18, Bahadurshah Market,<br />
                          M.A Jinnah Road, Karachi-Pakistan
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Phone</h3>
                        <a href="tel:+922132633557" className="text-muted-foreground hover:text-primary">
                          (92-21) 32633557
                        </a>
                        <p className="text-muted-foreground mt-1">Mobile: 0092-321-8209891</p>
                        <p className="text-muted-foreground">Mobile: 0092-300-8209891</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Email</h3>
                        <a href="mailto:zahidtyres@gmail.com" className="text-muted-foreground hover:text-primary break-all">
                          zahidtyres@gmail.com
                        </a>
                        <a href="mailto:zahidtyres@outlook.com" className="block text-muted-foreground hover:text-primary break-all">
                          zahidtyres@outlook.com
                        </a>
                        <a href="mailto:info@zahidtyres.com" className="block text-muted-foreground hover:text-primary break-all">
                          info@zahidtyres.com
                        </a>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <UserRound className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Contact Person</h3>
                        <p className="text-muted-foreground">Mr Aamir Iqbal</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Contact</h3>
                        <p className="text-muted-foreground">
                          Call or email for stock, supply and technical enquiries.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-3">Why Choose Us?</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>60+ years industry experience</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Authorized distributor status</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Technical consultation available</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Prompt stock availability and supply</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Quote Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-lg shadow-elegant p-8">
                  <h2 className="text-2xl font-bold mb-6">Request a Quote</h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="companyName">Company Name *</Label>
                        <Input
                          id="companyName"
                          name="companyName"
                          required
                          placeholder="Your Company Ltd."
                        />
                      </div>

                      <div>
                        <Label htmlFor="contactPerson">Contact Person *</Label>
                        <Input
                          id="contactPerson"
                          name="contactPerson"
                          required
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="+92 XXX XXXXXXX"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="your.email@company.com"
                        />
                      </div>

                      <div>
                        <Label htmlFor="application">Application Type *</Label>
                        <Select name="application" required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select application" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="earthmover">Earth-Mover</SelectItem>
                            <SelectItem value="forklift">Forklift</SelectItem>
                            <SelectItem value="port">Port Equipment</SelectItem>
                            <SelectItem value="construction">Construction</SelectItem>
                            <SelectItem value="industrial">Industrial</SelectItem>
                            <SelectItem value="mining">Mining</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="tyreModel">Tyre Model/Size</Label>
                        <Input
                          id="tyreModel"
                          name="tyreModel"
                          placeholder="e.g., BKT EM937 or the required tyre size"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="quantity">Quantity Required</Label>
                        <Input
                          id="quantity"
                          name="quantity"
                          type="number"
                          min="1"
                          placeholder="Number of tyres"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <Label htmlFor="message">Additional Details</Label>
                        <Textarea
                          id="message"
                          name="message"
                          rows={4}
                          placeholder="Tell us about your requirements, current equipment, working conditions, etc."
                        />
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      size="lg"
                      disabled={loading}
                      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending Request...
                        </>
                      ) : (
                        "Submit Quote Request"
                      )}
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      Use the form to share your tyre requirements with our team.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="border-t">
          <div className="w-full h-[400px] bg-muted">
            <iframe
              src="https://www.google.com/maps?q=Zahid+Ali+%26+Co,+18+Bahadurshah+Market,+M.A+Jinnah+Road,+Karachi,+Pakistan&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zahid Tyres Location"
            />
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
