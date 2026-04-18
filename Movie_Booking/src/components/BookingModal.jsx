import React, { useState } from "react";
import { X, Clock, Calendar, Star, Armchair, ArrowRight, CreditCard, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SeatSelection from "./SeatSelection";
import { cn, formatPrice } from "../lib/utils";

export default function BookingModal({ movie, isOpen, onClose, onFinish }) {
  const [step, setStep] = useState(1); // 1: Info, 2: Seats, 3: Success
  const [selectedTime, setSelectedTime] = useState("");
  const [bookingData, setBookingData] = useState(null);

  if (!isOpen || !movie) return null;

  const handleSeatConfirm = (seats) => {
    const data = {
      movie,
      time: selectedTime,
      seats,
      id: "BOOK-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    };
    setBookingData(data);
    setStep(3);
  };

  const handleFinish = () => {
    onFinish(bookingData);
    setStep(1);
    setSelectedTime("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-gray-900 w-full max-w-4xl rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white/70 hover:text-white transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
          {/* Left Column: Movie Info & Visual (Visible on desktop/larger screens) */}
          <div className="hidden lg:block lg:col-span-4 relative">
            <img
              src={movie.image}
              alt={movie.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
            <div className="absolute bottom-10 left-8 right-8 text-white">
              <span className="text-sm font-semibold text-brand-400 mb-2 block">{movie.genre}</span>
              <h2 className="text-3xl font-bold mb-4">{movie.title}</h2>
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span>{movie.rating}</span>
                </div>
                <span>•</span>
                <span>2h 45m</span>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Steps */}
          <div className="lg:col-span-8 p-8 md:p-12">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-10"
                >
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Select Showtime</h3>
                    <p className="text-gray-400">Choose your preferred timing for today.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {movie.showtimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={cn(
                          "py-4 rounded-2xl font-bold border-2 transition-all flex flex-col items-center gap-2",
                          selectedTime === time
                            ? "border-brand-600 bg-brand-600/10 text-white shadow-lg shadow-brand-600/10"
                            : "border-white/5 bg-white/5 text-gray-500 hover:border-white/20 hover:text-white"
                        )}
                      >
                        <Clock className="w-5 h-5" />
                        <span>{time}</span>
                      </button>
                    ))}
                  </div>

                  <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4">
                    <h4 className="font-semibold text-white">Movie Highlights</h4>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span>Now Playing</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Armchair className="w-4 h-4" />
                        <span>Recliner Available</span>
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={!selectedTime}
                    onClick={() => setStep(2)}
                    className="w-full py-5 bg-brand-600 hover:bg-brand-500 disabled:bg-gray-800 disabled:text-gray-500 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-600/20 mt-8"
                  >
                    Select My Seat
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="mb-8">
                    <button 
                      onClick={() => setStep(1)}
                      className="text-sm font-medium text-brand-500 hover:text-brand-400 mb-4 inline-block"
                    >
                      ← Back to timings
                    </button>
                    <h3 className="text-2xl font-bold text-white mb-2">Choose your Seats</h3>
                    <p className="text-gray-400">Select the best view available for you.</p>
                  </div>
                  <SeatSelection movie={movie} onConfirm={handleSeatConfirm} />
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-8 animate-bounce">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">Booking Successful!</h3>
                  <p className="text-gray-400 mb-10 max-w-sm">
                    Your tickets for <span className="text-white font-bold">{movie.title}</span> have been confirmed. We've sent the details to your email.
                  </p>

                  <div className="w-full max-w-sm bg-white/5 rounded-3xl p-6 border border-white/10 mb-10 text-left">
                    <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-1">Booking ID</p>
                        <p className="font-mono text-brand-400 font-bold">{bookingData?.id}</p>
                      </div>
                      <div className="p-2 bg-brand-600 rounded-lg">
                        <Popcorn className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Time</p>
                        <p className="text-sm font-bold text-white uppercase">{bookingData?.time}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Seats</p>
                        <p className="text-sm font-bold text-white">{bookingData?.seats.join(", ")}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleFinish}
                    className="w-full max-w-sm py-4 bg-white text-black hover:bg-gray-200 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                  >
                    Go to Dashboard
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Internal icon for step 3
function Popcorn({ className }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4" />
      <path d="M10 22 9 8" />
      <path d="m14 22 1-14" />
      <path d="M20 22 23 8" />
      <path d="M4 22 1 8" />
      <path d="M15 22h-6l-1-6h8l-1 6Z" />
    </svg>
  );
}
