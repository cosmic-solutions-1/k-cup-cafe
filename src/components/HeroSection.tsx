import { Link } from "react-router-dom";
import heroCoffee from "@/assets/hero-coffee.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroCoffee}
          alt="K Cup Cafe - Coffee on rustic table"
          className="w-full h-full object-cover"
        />
        {/* Overlay for blending */}
        <div className="absolute inset-0 bg-coffee-dark/50 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold italic text-cream leading-tight mb-6">
          Where Every Cup
          <br />
          Tells a Story
        </h1>

        <p className="font-body text-sm sm:text-base text-cream/80 mb-10 max-w-lg mx-auto leading-relaxed">
          Freshly brewed coffee, warm atmosphere and a place you'll always come
          back to.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/book-table"
            className="inline-block border border-cream/50 text-cream font-body text-sm px-8 py-3 rounded-sm hover:bg-warm-gold hover:border-warm-gold hover:text-coffee-dark transition-all duration-300"
          >
            Reserve Now
          </Link>

          <Link
            to="/menu"
            className="inline-block border border-cream/30 text-cream/80 font-body text-sm px-8 py-3 rounded-sm hover:border-warm-gold hover:text-warm-gold transition-all duration-300"
          >
            View Our Menu
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;