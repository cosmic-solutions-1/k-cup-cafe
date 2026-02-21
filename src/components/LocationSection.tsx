import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    title: "Where to Find Us",
    lines: ["123 Coffee Street", "Goa, 401309"],
  },
  {
    icon: Clock,
    title: "When We're Open",
    lines: ["Mon–Fri: 7AM – 8PM", "Sat–Sun: 8AM – 9PM"],
  },
  {
    icon: Phone,
    title: "Get in Touch",
    lines: ["8669442548", "hello@kcupcafe.com"],
  },
];

const LocationSection = () => {
  return (
    <section id="location" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold uppercase tracking-wide text-card-foreground">
            Location and Hours
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          {/* Map */}
          <div className="bg-muted rounded-lg overflow-hidden h-80 shadow-sm">
            <iframe
              title="K Cup Cafe Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61519.4313261539!2d73.7527467!3d15.2993265!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfea1c8c8c8c8c%3A0x0!2sGoa!5e0!3m2!1sen!2sin!4v1700000000000"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Info */}
          <div>
            <h3 className="font-display text-2xl font-semibold text-card-foreground mb-8">Visit Us</h3>
            <div className="space-y-6">
              {contactItems.map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-warm-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="text-warm-gold" size={18} />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-semibold text-card-foreground mb-0.5">{title}</h4>
                    {lines.map((line) => (
                      <p key={line} className="font-body text-sm text-muted-foreground">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Social */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-warm-gold/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="text-warm-gold" size={18} />
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-card-foreground mb-1">Follow Our Journey</h4>
                  <div className="flex gap-3">
                    {[Instagram, Facebook, Twitter].map((Icon, i) => (
                      <a key={i} href="#" className="text-muted-foreground hover:text-warm-gold transition-colors">
                        <Icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
