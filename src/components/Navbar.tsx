import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/k-cup-cafe-logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const isHome = location.pathname === "/";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-coffee-dark/95 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 md:px-8 h-16 md:h-auto">
        {/* Logo */}
       <Link to="/" className="flex items-center justify-center h-full">
          <img
  src={logo}
  alt="K Cup Café"
  className="h-8 md:h-12 w-auto object-contain"
/>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                className={`font-body text-sm tracking-wide transition-colors duration-300 ${
                  location.pathname === link.href
                    ? "text-warm-gold"
                    : "text-primary-foreground/90 hover:text-warm-gold"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Book a Table */}
        <Link
          to="/book-table"
          className="hidden md:inline-block border border-primary-foreground/70 text-primary-foreground font-body text-sm tracking-wide px-5 py-2 rounded hover:bg-warm-gold hover:border-warm-gold hover:text-coffee-dark transition-all duration-300"
        >
          Book a Table
        </Link>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-primary-foreground"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-coffee-dark/98 border-t border-primary-foreground/10">
          <ul className="flex flex-col items-center gap-4 py-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-body text-sm tracking-wide text-primary-foreground/80 hover:text-warm-gold transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/book-table"
                onClick={() => setIsOpen(false)}
                className="border border-primary-foreground/70 text-primary-foreground font-body text-sm px-5 py-2 rounded"
              >
                Book a Table
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;