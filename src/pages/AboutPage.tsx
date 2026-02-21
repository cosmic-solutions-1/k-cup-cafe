import Navbar from "@/components/Navbar";
import OurStorySection from "@/components/OurStorySection";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import cafeStory from "@/assets/cafe-story.jpg";
import barista from "@/assets/barista.jpg";
import cafeCounter from "@/assets/cafe-counter.jpg";
import cafeInterior from "@/assets/cafe-interior-1.jpg";
import { Heart, Leaf, Users } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Passion First",
    desc: "We put our heart into every cup. Coffee is not just a drink for us — it's a craft.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    desc: "From farm to cup, we choose ethical, eco-conscious partners at every step.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "K Cup Cafe is a gathering place. We build connections, not just serve coffee.",
  },
];

const team = [
  { name: "Arjun Kapoor", role: "Head Barista", image: barista },
  { name: "Priya Mehta", role: "Pastry Chef", image: cafeCounter },
  { name: "Ravi Sharma", role: "Cafe Manager", image: cafeInterior },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div>
        <PageHeader
          label="Who We Are"
          title="Our Story"
          subtitle="Born from a love for great coffee and warm spaces — K Cup Cafe has been a home for many since 2020."
          backgroundImage={cafeStory}
        />

        <OurStorySection />

        {/* Core Values */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="font-body text-sm uppercase tracking-[0.3em] text-accent mb-3">What Drives Us</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">Our Core Values</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-card rounded-sm p-8 text-center shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-warm-gold/15 flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-card-foreground mb-2">{title}</h4>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet the Team */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="font-body text-sm uppercase tracking-[0.3em] text-accent mb-3">The People Behind It</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-card-foreground">Meet the Team</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member) => (
                <div key={member.name} className="group text-center">
                  <div className="overflow-hidden rounded-sm mb-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="font-display text-lg font-semibold text-card-foreground">{member.name}</h4>
                  <p className="font-body text-sm text-accent">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote banner */}
        <section className="py-16 bg-primary text-center">
          <div className="container mx-auto px-6 max-w-xl">
            <p className="font-display text-2xl md:text-3xl italic font-semibold text-primary-foreground leading-relaxed">
              "Coffee is the common ground on which all humanity agrees."
            </p>
            <p className="font-body text-sm text-warm-gold mt-4 tracking-widest uppercase">— K Cup Cafe</p>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
