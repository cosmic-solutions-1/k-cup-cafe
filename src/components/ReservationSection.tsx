import { useState } from "react";

const ReservationSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "",
    occasion: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your reservation request has been submitted.");
    setFormData({ name: "", phone: "", guests: "2", date: "", time: "", occasion: "", message: "" });
  };

  const inputClass =
    "w-full px-4 py-3 bg-background border border-border rounded-sm font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50";

  return (
    <section id="reserve" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-2">
            Book Your Table
          </h2>
          <p className="font-body text-sm text-muted-foreground max-w-md mx-auto">
            Reserve your spot and enjoy an unforgettable dining experience at K Cup Café.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto bg-card p-8 rounded-sm shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <input
              type="text"
              placeholder="Full Name *"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClass}
            />
            <input
              type="tel"
              placeholder="Phone Number *"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={inputClass}
            />
            <select
              value={formData.guests}
              onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
              className={inputClass}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Occasion"
              value={formData.occasion}
              onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
              className={inputClass}
            />
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className={inputClass}
            />
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className={inputClass}
            />
          </div>
          <textarea
            placeholder="Special Requests (optional)"
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={`${inputClass} resize-none mb-5`}
          />
          <button
            type="submit"
            className="w-full bg-accent text-accent-foreground font-body font-semibold uppercase tracking-wider text-sm px-8 py-4 rounded-sm hover:bg-warm-gold transition-colors duration-300"
          >
            Reserve Now
          </button>
          <p className="font-body text-xs text-muted-foreground text-center mt-4">
            For parties larger than 8, please contact us directly at 8669442548.
          </p>
        </form>
      </div>
    </section>
  );
};

export default ReservationSection;
