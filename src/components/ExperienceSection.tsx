import cafeOutdoor from "@/assets/cafe-outdoor.jpg";
import barista from "@/assets/barista.jpg";
import cafeCounter from "@/assets/cafe-counter.jpg";
import cafeInterior from "@/assets/cafe-interior-1.jpg";

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-warm-beige">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-semibold italic text-foreground mb-3">
            The K Cup Cafe Experience
          </h2>
          <p className="font-body text-sm text-muted-foreground">It's more than just coffee</p>
        </div>

        <div className="flex justify-center gap-4 max-w-4xl mx-auto flex-wrap">
          {[cafeOutdoor, barista, cafeCounter, cafeInterior].map((img, i) => (
            <div key={i} className="w-40 h-48 md:w-48 md:h-56 overflow-hidden rounded-sm">
              <img
                src={img}
                alt={`K Cup Cafe experience ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
