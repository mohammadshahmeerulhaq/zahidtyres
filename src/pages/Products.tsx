import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { products } from "@/data/products";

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
            ) : selectedBrand === "all" && selectedCategory === "all" && !searchTerm ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {["BKT", "Solideal", "Aichi", "Trelleborg"].map((brandName) => {
                  const brandProducts = filteredProducts.filter((product) => product.brand === brandName);
                  if (brandProducts.length === 0) return null;

                  return (
                    <div key={brandName} className="min-w-0">
                      <div className="border-b-2 border-primary pb-3 mb-4">
                        <h2 className="text-xl font-bold text-primary">{brandName}</h2>
                      </div>
                      <div className="space-y-4">
                        {brandProducts.map((product) => (
                          <div
                            key={product.id}
                            className="block bg-card rounded-lg overflow-hidden shadow-elegant hover:shadow-glow transition-smooth group"
                          >
                            <div className="h-32 bg-white flex items-center justify-center p-2 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="max-h-full max-w-full object-contain group-hover:scale-105 transition-smooth"
                              />
                            </div>
                            <div className="p-4">
                              <h3 className="font-bold text-sm mb-2 group-hover:text-primary transition-smooth">
                                {product.name}
                              </h3>
                              <span className="text-xs bg-muted px-2 py-1 rounded">{product.application}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : selectedBrand === "all" ? (
              <div className="space-y-10">
                {["BKT", "Solideal", "Aichi", "Trelleborg"].map((brandName) => {
                  const brandProducts = filteredProducts.filter((product) => product.brand === brandName);
                  if (brandProducts.length === 0) return null;

                  return (
                    <section key={brandName}>
                      <div className="border-b-2 border-primary pb-3 mb-5">
                        <h2 className="text-2xl font-bold text-primary">{brandName}</h2>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {brandProducts.map((product) => (
                          <div
                            key={product.id}
                            className="bg-card rounded-lg overflow-hidden shadow-elegant hover:shadow-glow transition-smooth group"
                          >
                            <div className="h-40 bg-white flex items-center justify-center p-3">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="max-h-full max-w-full object-contain group-hover:scale-105 transition-smooth"
                              />
                            </div>
                            <div className="p-4">
                              <h3 className="font-bold text-sm mb-2 group-hover:text-primary transition-smooth">
                                {product.name}
                              </h3>
                              <span className="text-xs bg-muted px-2 py-1 rounded">{product.application}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-card rounded-lg overflow-hidden shadow-elegant hover:shadow-glow transition-smooth group"
                  >
                    <div className="h-40 bg-white flex items-center justify-center p-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-smooth"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-sm mb-2 group-hover:text-primary transition-smooth">{product.name}</h3>
                      <span className="text-xs bg-muted px-2 py-1 rounded">{product.application}</span>
                    </div>
                  </div>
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
