import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/k-cup-cafe-logo.png";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for subscribing!");
    setEmail("");
  };

  return (
    <footer className="bg-coffee-dark py-14">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo & tagline */}
          <div>
            <img src={logo} alt="K Cup Café" className="h-12 w-auto mb-4" />
            <p className="font-display text-sm italic text-primary-foreground/70 mb-5">
              Where Every Cup Tells a Story
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="TikTok" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-warm-gold hover:border-warm-gold transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-warm-gold hover:border-warm-gold transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-warm-gold hover:border-warm-gold transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold italic text-primary-foreground mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-primary-foreground/60 hover:text-warm-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold italic text-primary-foreground mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-warm-gold shrink-0" />
                <span className="font-body text-sm text-primary-foreground/60">Hello@KCupcafe</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-warm-gold shrink-0" />
                <span className="font-body text-sm text-primary-foreground/60">+ 91 8669442548</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-warm-gold shrink-0" />
                <span className="font-body text-sm text-primary-foreground/60">123 Coffee Street, Downtown</span>
              </li>
            </ul>
          </div>

          {/* Stay Updated */}
          <div>
            <h4 className="font-display text-lg font-semibold italic text-primary-foreground mb-5">Stay Updated</h4>
            <p className="font-body text-sm text-primary-foreground/60 mb-3">E-Mail Address</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-coffee-medium/50 border border-primary-foreground/15 rounded-sm font-body text-sm text-primary-foreground placeholder:text-primary-foreground/30 focus:outline-none focus:ring-1 focus:ring-warm-gold/50"
              />
              <button
                type="submit"
                className="font-body text-sm border border-primary-foreground/40 text-primary-foreground px-6 py-2 rounded-sm hover:bg-warm-gold hover:border-warm-gold hover:text-coffee-dark transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="font-body text-xs text-primary-foreground/40">
            © 2025 KCupCafe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
