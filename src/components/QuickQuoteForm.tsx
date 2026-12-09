import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const QuickQuoteForm = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      application: formData.get("application"),
      size: formData.get("size"),
      quantity: formData.get("quantity"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    };

    const subject = encodeURIComponent("Quick Tyre Quote Request");
    const body = encodeURIComponent(
      `Application: ${data.application}\nTyre Size: ${data.size}\nQuantity: ${data.quantity}\nPhone: ${data.phone}\nEmail: ${data.email}`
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
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Quick Quote Request</h2>
            <p className="text-primary-foreground/80">
              Get a fast quote for your tyre requirements.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="application" className="text-primary-foreground">Application Type</Label>
                <Select name="application" required>
                  <SelectTrigger className="bg-white/20 border-white/30 text-primary-foreground">
                    <SelectValue placeholder="Select application" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="earthmover">Earth-Mover</SelectItem>
                    <SelectItem value="forklift">Forklift</SelectItem>
                    <SelectItem value="port">Port Equipment</SelectItem>
                    <SelectItem value="construction">Construction</SelectItem>
                    <SelectItem value="industrial">Industrial</SelectItem>
                    <SelectItem value="mining">Mining</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="size" className="text-primary-foreground">Tyre Size</Label>
                <Input
                  id="size"
                  name="size"
                  placeholder="e.g., 23.5-25"
                  required
                  className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-primary-foreground/50"
                />
              </div>

              <div>
                <Label htmlFor="quantity" className="text-primary-foreground">Quantity</Label>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="1"
                  placeholder="Number of tyres"
                  required
                  className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-primary-foreground/50"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-primary-foreground">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+92 XXX XXXXXXX"
                  required
                  className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-primary-foreground/50"
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="email" className="text-primary-foreground">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@company.com"
                  required
                  className="bg-white/20 border-white/30 text-primary-foreground placeholder:text-primary-foreground/50"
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
                  Sending...
                </>
              ) : (
                "Get Quote"
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default QuickQuoteForm;
