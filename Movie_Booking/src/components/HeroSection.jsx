import React, { useState, useEffect } from "react";
import { Play, Info, Ticket, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";

const featuredMovies = [
  {
    id: 1,
    title: "Dune: Part Two",
    description: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop",
    rating: 4.9,
    genre: "Sci-Fi / Adventure",
    year: 2024,
  },
  {
    id: 2,
    title: "Oppenheimer",
    description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2070&auto=format&fit=crop",
    rating: 4.8,
    genre: "Drama / History",
    year: 2023,
  },
  {
    id: 3,
    title: "Spider-Man: Across the Spider-Verse",
    description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    image: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=2070&auto=format&fit=crop",
    rating: 4.9,
    genre: "Animation / Action",
    year: 2023,
  }
];

export default function HeroSection({ onBookClick }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featuredMovies.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const movie = featuredMovies[index];

  return (
    <section className="relative h-[90vh] md:h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={movie.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Image with optimized loading */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
            style={{ backgroundImage: `url(${movie.image})` }}
          />
          
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-[#030712]/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 md:px-8 flex flex-col justify-center">
        <motion.div
          key={movie.id + "-content"}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1 bg-brand-600/20 backdrop-blur-md border border-brand-500/30 px-3 py-1 rounded-full">
              <Star className="w-4 h-4 text-brand-400 fill-brand-400" />
              <span className="text-sm font-semibold text-brand-400">{movie.rating} Rating</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-sm font-medium text-gray-300">{movie.genre}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
            {movie.title}
          </h1>
          
          <p className="text-lg text-gray-400 mb-10 leading-relaxed line-clamp-3">
            {movie.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button 
              onClick={() => onBookClick(movie)}
              className="group flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 shadow-xl shadow-brand-600/20"
            >
              <Ticket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Book Tickets
            </button>
            <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold transition-all border border-white/10">
              <Info className="w-5 h-5" />
              More Details
            </button>
          </div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-12 right-4 md:right-8 flex items-center gap-4">
        <div className="flex gap-2 mr-4">
          {featuredMovies.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1 transition-all duration-300 rounded-full",
                i === index ? "w-8 bg-brand-500" : "w-4 bg-white/20"
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIndex((prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length)}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setIndex((prev) => (prev + 1) % featuredMovies.length)}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
