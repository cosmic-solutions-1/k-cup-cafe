import Navbar from "@/components/Navbar";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import cafeInterior from "@/assets/cafe-interior-1.jpg";
import { CheckCircle } from "lucide-react";

const perks = [
  "Guaranteed window or corner seating on request",
  "Complimentary welcome drink for parties of 4+",
  "Special occasion setups (candles, flowers) available",
  "Priority service for pre-booked guests",
];

const BookTablePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div>
        <PageHeader
          label="Make a Reservation"
          title="Book a Table"
          subtitle="Reserve your spot and we'll make sure everything is ready for you."
          backgroundImage={cafeInterior}
        />

        {/* Perks strip */}
        <section className="py-14 bg-primary">
          <div className="container mx-auto px-6">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {perks.map((perk) => (
                <div key={perk} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-warm-gold shrink-0 mt-0.5" />
                  <p className="font-body text-sm text-primary-foreground/80 leading-snug">{perk}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ReservationSection />
      </div>
      <Footer />
    </div>
  );
};

export default BookTablePage;
