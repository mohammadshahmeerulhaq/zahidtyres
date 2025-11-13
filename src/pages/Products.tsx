import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const products = [
  {
    id: 1,
    name: "BKT Earthmax SR 468",
    brand: "BKT",
    category: "earthmover",
    application: "Mining & Quarry",
    size: "23.5-25",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=600",
    description: "Heavy-duty radial tyre for earth-moving equipment"
  },
  {
    id: 2,
    name: "Solideal Hauler",
    brand: "Solideal",
    category: "forklift",
    application: "Material Handling",
    size: "28x9-15",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600",
    description: "Premium solid tyre for forklifts"
  },
  {
    id: 3,
    name: "Trelleborg Elite XP",
    brand: "Trelleborg",
    category: "port",
    application: "Port Equipment",
    size: "18.00-25",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=600",
    description: "High-performance tyre for container handlers"
  },
  {
    id: 4,
    name: "Aichi Solid SR-01",
    brand: "Aichi",
    category: "solid",
    application: "Industrial",
    size: "250-15",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=600",
    description: "Japanese solid rubber tyre"
  },
  {
    id: 5,
    name: "BKT EM 936",
    brand: "BKT",
    category: "construction",
    application: "Construction",
    size: "17.5-25",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=600",
    description: "Durable construction equipment tyre"
  },
  {
    id: 6,
    name: "Solideal Magnum",
    brand: "Solideal",
    category: "forklift",
    application: "Warehouse",
    size: "7.00-12",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600",
    description: "Solid pneumatic shape tyre"
  }
];

const Products = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get("category") || "all"
  );

  useEffect(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.size.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedBrand !== "all") {
      filtered = filtered.filter((p) => p.brand === selectedBrand);
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedBrand, selectedCategory]);

  return (
    <>
      <Helmet>
        <title>Industrial Tyres Products | Zahid Tyres Pakistan</title>
        <meta name="description" content="Browse our complete range of off-road, industrial, and solid rubber tyres from BKT, Solideal, Trelleborg, and Aichi." />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl">
              Explore our comprehensive range of industrial tyres for various applications
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="section-padding border-b">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or size..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>

              <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                <SelectTrigger>
                  <SelectValue placeholder="All Brands" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Brands</SelectItem>
                  <SelectItem value="BKT">BKT</SelectItem>
                  <SelectItem value="Solideal">Solideal</SelectItem>
                  <SelectItem value="Trelleborg">Trelleborg</SelectItem>
                  <SelectItem value="Aichi">Aichi</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="earthmover">Earth-Mover</SelectItem>
                  <SelectItem value="forklift">Forklift</SelectItem>
                  <SelectItem value="port">Port Equipment</SelectItem>
                  <SelectItem value="solid">Solid Rubber</SelectItem>
                  <SelectItem value="construction">Construction</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedBrand("all");
                  setSelectedCategory("all");
                }}
              >
                Reset Filters
              </Button>
            </div>

            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredProducts.length} of {products.length} products
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="section-padding">
          <div className="section-container">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    className="bg-card rounded-lg overflow-hidden shadow-elegant hover:shadow-glow transition-smooth group"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary">{product.brand}</span>
                        <span className="text-xs text-muted-foreground">{product.size}</span>
                      </div>
                      <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-smooth">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs bg-muted px-2 py-1 rounded">{product.application}</span>
                        <Button variant="link" size="sm" className="p-0 h-auto">
                          View Details →
                        </Button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
};

export default Products;
