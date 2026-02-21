import Navbar from "@/components/Navbar";
import MenuSection from "@/components/MenuSection";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import heroCoffee from "@/assets/hero-coffee.jpg";
import { Leaf, Flame, Clock } from "lucide-react";

const dietaryBadges = [
  { icon: Leaf, label: "Vegan Options", desc: "Plant-based choices clearly marked on every item." },
  { icon: Flame, label: "Spice Level Choices", desc: "Customize heat levels for savory food items." },
  { icon: Clock, label: "All-Day Breakfast", desc: "Our breakfast menu is available all day long." },
];

const MenuPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div>
        <PageHeader
          label="What We Serve"
          title="Our Menu"
          subtitle="Handcrafted drinks, freshly baked goods and wholesome food made with love every day."
          backgroundImage={heroCoffee}
        />
        <MenuSection />

        {/* Dietary & Info Strip */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="font-body text-sm uppercase tracking-[0.3em] text-accent mb-3">Good To Know</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-card-foreground">
                We Cater to Everyone
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {dietaryBadges.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-background rounded-sm p-8 text-center shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-warm-gold/15 flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-foreground mb-2">{label}</h4>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sourcing Banner */}
        <section className="py-16 bg-primary text-center">
          <div className="container mx-auto px-6 max-w-2xl">
            <p className="font-body text-sm uppercase tracking-[0.3em] text-warm-gold mb-3">Our Promise</p>
            <h3 className="font-display text-3xl font-bold italic text-primary-foreground mb-4">
              Ethically Sourced, Always Fresh
            </h3>
            <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">
              Every ingredient we use is sourced from responsible farms and local suppliers. We believe great food starts with honest ingredients.
            </p>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default MenuPage;
