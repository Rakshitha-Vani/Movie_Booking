import React from "react";
import { Ticket, Clock, Calendar, MapPin, Hash, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

export default function Dashboard({ bookings, onCancel }) {
  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto" id="dashboard">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-bold text-white mb-3">User Dashboard</h2>
          <p className="text-gray-400">Manage your active bookings and viewing history.</p>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
          <button className="px-6 py-2 bg-brand-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-brand-600/20">
            Active Bookings
          </button>
          <button className="px-6 py-2 text-gray-500 hover:text-white rounded-lg text-sm font-bold transition-all">
            History
          </button>
        </div>
      </div>

      {bookings.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {bookings.map((booking, index) => (
            <motion.div
              key={booking.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-[#0d101a] rounded-[2rem] overflow-hidden border border-white/10 hover:border-brand-500/30 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Poster Side */}
                <div className="sm:w-40 h-48 sm:h-auto overflow-hidden">
                  <img
                    src={booking.movie.image}
                    alt={booking.movie.title}
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>

                {/* Content Side */}
                <div className="flex-1 p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{booking.movie.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-brand-500 font-bold uppercase tracking-wider">
                        <Hash className="w-3 h-3" />
                        <span>{booking.id}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => onCancel(booking.id)}
                      className="p-2 text-gray-600 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Date</p>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Calendar className="w-4 h-4 text-brand-500" />
                        <span className="text-sm">{booking.date}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Time</p>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Clock className="w-4 h-4 text-brand-500" />
                        <span className="text-sm font-bold uppercase">{booking.time}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Seats</p>
                      <div className="flex items-center gap-2 text-gray-300">
                        <Ticket className="w-4 h-4 text-brand-500" />
                        <span className="text-sm font-bold">{booking.seats.join(", ")}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Cinema</p>
                      <div className="flex items-center gap-2 text-gray-300">
                        <MapPin className="w-4 h-4 text-brand-500" />
                        <span className="text-sm">Grand Cinema PVR</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold transition-all border border-white/5">
                      Download Ticket
                    </button>
                    <button className="flex-1 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-brand-600/20">
                      View QR
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Animated accent bar */}
              <div className="absolute bottom-0 left-0 h-1 bg-brand-500 transition-all duration-300 w-0 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white/5 border border-dashed border-white/10 rounded-[3rem] py-24 flex flex-col items-center justify-center text-center px-4">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-8">
            <Ticket className="w-10 h-10 text-gray-700" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">No Active Bookings</h3>
          <p className="text-gray-400 max-w-sm mb-10">
            You haven't booked any movies yet. Head over to the home page to explore the latest hits.
          </p>
          <a
            href="#movies"
            className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-brand-600/20"
          >
            Explore Movies
          </a>
        </div>
      )}
    </section>
  );
}
