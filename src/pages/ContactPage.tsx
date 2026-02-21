import Navbar from "@/components/Navbar";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import cafeOutdoor from "@/assets/cafe-outdoor.jpg";
import { MessageSquare, Instagram, Facebook, Twitter } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "Do you take walk-ins?", a: "Yes! Walk-ins are always welcome, though we recommend booking for groups of 4 or more." },
  { q: "Is there Wi-Fi available?", a: "Absolutely. Free high-speed Wi-Fi is available to all our guests throughout the cafe." },
  { q: "Do you offer outdoor seating?", a: "Yes, we have a lovely outdoor terrace that's open during good weather." },
  { q: "Can we host private events?", a: "We offer private event bookings on selected days. Contact us to discuss your requirements." },
];

const ContactPage = () => {
  const [open, setOpen] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for reaching out! We'll get back to you shortly.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div>
        <PageHeader
          label="Get In Touch"
          title="Contact Us"
          subtitle="We'd love to hear from you. Whether it's a question, feedback or a special request — reach out anytime."
          backgroundImage={cafeOutdoor}
        />

        <LocationSection />

        {/* Quick Contact Form */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto items-start">
              <div>
                <p className="font-body text-sm uppercase tracking-[0.3em] text-accent mb-3">Drop Us A Message</p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">We're Here to Help</h2>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
                  Fill out the form and our team will get back to you within 24 hours. For urgent queries, give us a call directly.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MessageSquare size={18} className="text-accent shrink-0" />
                    <span className="font-body text-sm text-muted-foreground">hello@kcupcafe.com</span>
                  </div>
                  <div className="flex items-center gap-4 pt-2">
                    {[Instagram, Facebook, Twitter].map((Icon, i) => (
                      <a key={i} href="#" className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center hover:bg-accent hover:border-accent group transition-colors">
                        <Icon size={15} className="text-muted-foreground group-hover:text-accent-foreground transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="text" placeholder="Your Name" required
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
                <input
                  type="email" placeholder="Email Address" required
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
                <textarea
                  placeholder="Your message..." rows={5} required
                  value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                />
                <button type="submit" className="w-full bg-primary text-primary-foreground font-body font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-sm hover:bg-coffee-medium transition-colors duration-300">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="font-body text-sm uppercase tracking-[0.3em] text-accent mb-3">Common Questions</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-card-foreground">FAQ</h2>
            </div>
            <div className="max-w-2xl mx-auto space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-background rounded-sm border border-border overflow-hidden">
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left font-body font-semibold text-foreground text-sm hover:bg-secondary transition-colors"
                  >
                    {faq.q}
                    <span className="text-accent text-lg ml-4">{open === i ? "−" : "+"}</span>
                  </button>
                  {open === i && (
                    <div className="px-6 pb-4">
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
