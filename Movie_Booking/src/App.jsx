import React, { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import MovieGrid from "./components/MovieGrid";
import BookingModal from "./components/BookingModal";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import { AnimatePresence } from "framer-motion";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookings, setBookings] = useState([]);

  const handleBookClick = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleBookingComplete = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-brand-500/30 selection:text-brand-200">
      <Header />
      
      <main>
        {/* Home Section */}
        <section id="home">
          <HeroSection onBookClick={handleBookClick} />
        </section>

        {/* Movies Section */}
        <MovieGrid onBook={handleBookClick} />

        {/* User Dashboard Section */}
        <Dashboard 
          bookings={bookings} 
          onCancel={handleCancelBooking} 
        />
      </main>

      <Footer />

      {/* Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <BookingModal
            movie={selectedMovie}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onFinish={handleBookingComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
