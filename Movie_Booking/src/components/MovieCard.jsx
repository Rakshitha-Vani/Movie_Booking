import React from "react";
import { Star, Clock, Ticket } from "lucide-react";
import { motion } from "framer-motion";
import { formatPrice } from "../lib/utils";

export default function MovieCard({ movie, onBook }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative bg-gray-900 rounded-3xl overflow-hidden border border-white/5 hover:border-brand-500/50 transition-all duration-300 shadow-xl"
    >
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Rating Badge */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold text-white">{movie.rating}</span>
        </div>

        {/* Action Button (Overlay) */}
        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() => onBook(movie)}
            className="w-full bg-brand-600 hover:bg-brand-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-brand-600/40"
          >
            <Ticket className="w-4 h-4" />
            Book Now
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white group-hover:text-brand-400 transition-colors line-clamp-1">
            {movie.title}
          </h3>
          <span className="text-sm font-semibold text-brand-500">{formatPrice(movie.price)}</span>
        </div>
        
        <div className="flex items-center gap-3 text-gray-500 text-xs mb-4">
          <span className="bg-white/5 px-2 py-0.5 rounded uppercase tracking-wider">{movie.genre}</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>2h 45m</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {movie.showtimes.slice(0, 3).map((time) => (
            <span 
              key={time} 
              className="px-2 py-1 bg-white/5 rounded text-[10px] text-gray-400 font-medium"
            >
              {time}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}