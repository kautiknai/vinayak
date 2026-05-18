"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import BookingModal from "@/components/BookingModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preSelectedService, setPreSelectedService] = useState<string>("");

  const openBooking = useCallback((serviceId?: string) => {
    setPreSelectedService(serviceId || "");
    setBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  return (
    <>
      <Navbar onBookNow={() => openBooking()} />
      <main className="flex-1">
        <Hero onBookNow={() => openBooking()} />
        <About />
        <Services onBookService={(id) => openBooking(id)} />
      </main>
      <Footer />
      <BookingModal
        isOpen={bookingOpen}
        onClose={closeBooking}
        preSelectedService={preSelectedService}
      />
    </>
  );
}
