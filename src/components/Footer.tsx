import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              ZAHID <span className="text-secondary">TYRES</span>
            </h3>
            <p className="text-sm text-primary-foreground/80 mb-4">
              ZAHID ALI & CO. - Importers, Exporters & Representative of premium off-road and industrial tyres since 1960.
            </p>
            <div className="flex gap-3">
              <span className="text-sm text-primary-foreground/70">Karachi, Pakistan</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link to="/" className="hover:text-secondary transition-smooth">Home</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-secondary transition-smooth">Products</Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-secondary transition-smooth">Brands</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-secondary transition-smooth">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition-smooth">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <Link to="/products?category=earthmover" className="hover:text-secondary transition-smooth">
                  Earth-Mover Tyres
                </Link>
              </li>
              <li>
                <Link to="/products?category=forklift" className="hover:text-secondary transition-smooth">
                  Forklift Tyres
                </Link>
              </li>
              <li>
                <Link to="/products?category=port" className="hover:text-secondary transition-smooth">
                  Port Tyres
                </Link>
              </li>
              <li>
                <Link to="/products?category=solid" className="hover:text-secondary transition-smooth">
                  Solid Rubber Tyres
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span>1st Floor, 18, Bahadurshah Market, M.A Jinnah Road, Karachi-Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+922132633557" className="hover:text-secondary transition-smooth">
                  (92-21) 32633557
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <div>
                  <a href="mailto:zahidtyres@gmail.com" className="block hover:text-secondary transition-smooth">zahidtyres@gmail.com</a>
                  <a href="mailto:zahidtyres@outlook.com" className="block hover:text-secondary transition-smooth">zahidtyres@outlook.com</a>
                  <a href="mailto:info@zahidtyres.com" className="block hover:text-secondary transition-smooth">info@zahidtyres.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Zahid Ali & Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
