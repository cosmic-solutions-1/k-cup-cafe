import { useState } from "react";
import { Link } from "react-router-dom";

import cappuccino from "@/assets/cappuccino.jpg";
import espresso from "@/assets/espresso.jpg";
import icedCoffee from "@/assets/iced-coffee.jpg";
import croissant from "@/assets/croissant.jpg";
import sandwich from "@/assets/sandwich.jpg";
import cake from "@/assets/cake.jpg";
import avocadoToast from "@/assets/avocado-toast.jpg";
import fries from "@/assets/fries.jpg";
import muffin from "@/assets/chocolate-muffin.png"; // ✅ NEW IMAGE

const menuItems = [
  {
    name: "Cappuccino",
    desc: "Rich espresso with velvety steamed milk",
    price: "₹200",
    category: "Coffee",
    image: cappuccino,
  },
  {
    name: "Cold Brew",
    desc: "Smooth, slow-steeped iced coffee",
    price: "₹180",
    category: "Coffee",
    image: icedCoffee,
  },
  {
    name: "Caramel Latte",
    desc: "Espresso with caramel & steamed milk",
    price: "₹320",
    category: "Coffee",
    image: espresso,
  },
  {
    name: "Butter Croissant",
    desc: "Flaky, golden French-style pastry",
    price: "₹400",
    category: "Food",
    image: croissant,
  },
  {
    name: "Avocado Toast",
    desc: "Smashed avo on sourdough with chilli",
    price: "₹300",
    category: "Food",
    image: avocadoToast,
  },
  {
    name: "Tiramisu",
    desc: "Classic Italian coffee-flavoured dessert",
    price: "₹350",
    category: "Desserts",
    image: cake,
  },
  {
    name: "Classic Sandwich",
    desc: "Grilled chicken with fresh vegetables",
    price: "₹350",
    category: "Food",
    image: sandwich,
  },
  {
    name: "Chocolate Muffin",
    desc: "Freshly baked with Belgian chocolate",
    price: "₹250",
    category: "Desserts",
    image: muffin, // ✅ FIXED
  },
  {
    name: "Crispy Fries",
    desc: "Golden fries with signature seasoning",
    price: "₹250",
    category: "Food",
    image: fries,
  },
];

const MenuSection = () => {
  const [cart, setCart] = useState<any[]>([]);

  const handleAddToCart = (item: any) => {
    setCart((prev) => [...prev, item]);
    alert(`${item.name} added to cart 🛒`);
  };

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <p className="font-body text-sm uppercase tracking-[0.3em] text-accent mb-3">
            What We Serve
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground">
            Menu Items
          </h2>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="group bg-card rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="overflow-hidden">
                <img
  src={item.image}
  alt={item.name}
  className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-500"
/>
              </div>

              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-card-foreground">
                  {item.name}
                </h3>
                <p className="font-body text-xs text-muted-foreground mb-3 leading-relaxed">
                  {item.desc}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-accent">
                    {item.price}
                  </span>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="font-body text-xs uppercase tracking-wider text-warm-gold hover:text-accent transition-colors"
                  >
                    Add to Cart →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu */}
        <div className="text-center">
          <Link
            to="/menu"
            className="inline-block border border-foreground/30 text-foreground font-body text-sm uppercase tracking-wider px-8 py-3 rounded-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
          >
            View Full Menu →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;