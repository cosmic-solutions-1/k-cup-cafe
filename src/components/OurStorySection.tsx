import { Coffee, Sunrise, Home } from "lucide-react";
import cafeStory from "@/assets/cafe-story.jpg";

const features = [
  { icon: Coffee, title: "Premium Beans", description: "Ethically sourced from around the world." },
  { icon: Sunrise, title: "Fresh Daily", description: "Freshly baked every morning." },
  { icon: Home, title: "Cozy Atmosphere", description: "Your home away from home." },
];

const OurStorySection = () => {
  return (
    <section id="story" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Left - Image */}
          <div className="overflow-hidden rounded-sm shadow-md">
            <img
              src={cafeStory}
              alt="K Cup Cafe story"
              className="w-full h-80 object-cover"
            />
          </div>

          {/* Right - Text */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold italic text-foreground mb-5">
              Our Story
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
              K Cup Cafe opened its doors in 2020 with a simple mission: to bring people together over exceptional
              coffee. We source our beans from sustainable farms and roast them to perfection. Whether you're here for a
              quick espresso or a lazy afternoon, we've created a space where everyone feels at home.
            </p>

            {/* Feature icons row */}
            <div className="flex gap-8">
              {features.map((feat) => (
                <div key={feat.title} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-warm-gold/20 flex items-center justify-center mb-2">
                    <feat.icon className="text-accent" size={20} />
                  </div>
                  <h4 className="font-display text-xs font-semibold text-foreground mb-0.5">{feat.title}</h4>
                  <p className="font-body text-[11px] text-muted-foreground">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;
