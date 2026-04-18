import React, { useState } from "react";
import { Armchair, CheckCircle2 } from "lucide-react";
import { cn, formatPrice } from "../lib/utils";

const ROWS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const COLS = 10;

export default function SeatSelection({ movie, onConfirm }) {
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  // Simulated reserved seats
  const [reservedSeats] = useState(() => {
    return Array.from({ length: 15 }, () => {
      const row = ROWS[Math.floor(Math.random() * ROWS.length)];
      const col = Math.floor(Math.random() * COLS) + 1;
      return `${row}${col}`;
    });
  });

  const toggleSeat = (id) => {
    if (reservedSeats.includes(id)) return;
    setSelectedSeats((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const totalPrice = selectedSeats.length * movie.price;

  return (
    <div className="flex flex-col items-center py-8">
      {/* Screen */}
      <div className="w-full max-w-md mb-16">
        <div className="h-2 bg-brand-500/30 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.3)] mb-2" />
        <p className="text-center text-[10px] uppercase tracking-[0.2em] text-gray-500">Screen This Way</p>
      </div>

      {/* Grid */}
      <div className="grid gap-3 mb-12">
        {ROWS.map((row) => (
          <div key={row} className="flex gap-3 items-center">
            <span className="w-4 text-[10px] font-bold text-gray-600">{row}</span>
            <div className="flex gap-2 mr-4">
              {Array.from({ length: COLS }).map((_, i) => {
                const seatId = `${row}${i + 1}`;
                const isSelected = selectedSeats.includes(seatId);
                const isReserved = reservedSeats.includes(seatId);

                return (
                  <button
                    key={seatId}
                    disabled={isReserved}
                    onClick={() => toggleSeat(seatId)}
                    className={cn(
                      "group relative w-7 h-7 md:w-8 md:h-8 flex items-center justify-center rounded-lg transition-all duration-200",
                      isReserved 
                        ? "bg-gray-800 text-gray-700 cursor-not-allowed" 
                        : isSelected
                        ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30 ring-2 ring-brand-400/50"
                        : "bg-white/5 text-gray-500 hover:bg-white/10 hover:text-white border border-white/5"
                    )}
                  >
                    <Armchair className={cn(
                      "w-4 h-4 md:w-5 md:h-5",
                      isSelected && "scale-110"
                    )} />
                    
                    {/* Tooltip */}
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 whitespace-nowrap">
                      {seatId}
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="w-4 text-[10px] font-bold text-gray-600">{row}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-8 mb-12 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-white/5 border border-white/10" />
          <span className="text-gray-400">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-brand-600 shadow-sm" />
          <span className="text-gray-400">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-gray-800" />
          <span className="text-gray-400">Reserved</span>
        </div>
      </div>

      {/* Summary Footer (within modal usually) */}
      <div className="w-full bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Seats Selected</p>
            <div className="flex flex-wrap gap-2">
              {selectedSeats.length > 0 ? (
                selectedSeats.map(id => (
                  <span key={id} className="text-sm font-bold text-white bg-brand-500/20 px-2 py-0.5 rounded border border-brand-500/30">
                    {id}
                  </span>
                ))
              ) : (
                <span className="text-sm text-gray-600 italic">No seats selected</span>
              )}
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total Price</p>
            <p className="text-2xl font-bold text-white">{formatPrice(totalPrice)}</p>
          </div>
        </div>

        <button
          disabled={selectedSeats.length === 0}
          onClick={() => onConfirm(selectedSeats)}
          className="w-full py-4 bg-brand-600 hover:bg-brand-500 disabled:bg-gray-800 disabled:text-gray-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-600/20"
        >
          <CheckCircle2 className="w-5 h-5" />
          Confirm Selection
        </button>
      </div>
    </div>
  );
}