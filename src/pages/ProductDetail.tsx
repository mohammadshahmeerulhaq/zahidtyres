import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Package } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ProductDetail = () => {
  const { id } = useParams();

  // Mock product data - in real app, fetch from API
  const product = {
    id: id,
    name: "BKT Earthmax SR 468",
    brand: "BKT",
    category: "Earth-Mover Tyres",
    size: "23.5-25",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200",
    description: "The BKT Earthmax SR 468 is a premium radial tyre designed for earth-moving equipment operating in severe conditions. It features an extra-deep tread pattern for maximum traction and extended tyre life.",
    features: [
      "Extra-deep tread pattern for extended life",
      "Superior traction in all conditions",
      "Enhanced cut and puncture resistance",
      "Optimized heat dissipation",
      "Reduced vibration for operator comfort"
    ],
    specifications: {
      "Type": "Radial",
      "Pattern": "E4",
      "Ply Rating": "** (2 Star)",
      "Rim Size": "25",
      "Overall Diameter": "1680 mm",
      "Section Width": "597 mm",
      "Tread Depth": "50 mm",
      "Load Index": "196",
      "Speed Rating": "B"
    },
    applications: ["Mining", "Quarry", "Construction", "Heavy Earth-Moving"],
    datasheet: "/downloads/bkt-earthmax-sr468.pdf"
  };

  return (
    <>
      <Helmet>
        <title>{product.name} - {product.brand} | Zahid Tyres</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <main>
        {/* Breadcrumb */}
        <section className="border-b bg-muted/30">
          <div className="section-container py-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span>/</span>
              <Link to="/products" className="hover:text-primary">Products</Link>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </div>
          </div>
        </section>

        {/* Product Details */}
        <section className="section-padding">
          <div className="section-container">
            <Button asChild variant="outline" size="sm" className="mb-6">
              <Link to="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Products
              </Link>
            </Button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Image */}
              <div>
                <div className="aspect-square overflow-hidden rounded-lg shadow-elegant">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Info */}
              <div>
                <div className="mb-4">
                  <span className="text-sm font-semibold text-primary">{product.brand}</span>
                  <h1 className="text-3xl md:text-4xl font-bold mt-2 mb-2">{product.name}</h1>
                  <p className="text-muted-foreground">{product.category} • Size: {product.size}</p>
                </div>

                <p className="text-lg mb-6">{product.description}</p>

                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                    <Link to="/contact">Request Quote</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={product.datasheet} download>
                      <Download className="mr-2 h-5 w-5" />
                      Download Datasheet
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Specifications */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6">Technical Specifications</h2>
              <div className="bg-card rounded-lg shadow-elegant overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-1/3">Specification</TableHead>
                      <TableHead>Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <TableRow key={key}>
                        <TableCell className="font-medium">{key}</TableCell>
                        <TableCell>{value}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Applications */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-6">Recommended Applications</h2>
              <div className="flex flex-wrap gap-3">
                {product.applications.map((app) => (
                  <div
                    key={app}
                    className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full"
                  >
                    <Package className="h-4 w-4 text-primary" />
                    <span className="font-medium">{app}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default ProductDetail;
