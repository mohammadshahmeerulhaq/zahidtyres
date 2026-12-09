import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package } from "lucide-react";
import { products } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams();

  const selected = products.find((item) => item.id === Number(id)) ?? products[0];
  const product = {
    id,
    name: selected.name,
    brand: selected.brand,
    category: selected.category,
    size: selected.size,
    image: selected.image,
    description: selected.description,
    applications: [selected.application, selected.category]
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

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                    <Link to="/contact">Request Quote</Link>
                  </Button>
                </div>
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
