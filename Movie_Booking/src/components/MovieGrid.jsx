import React, { useState } from "react";
import { Filter, Search } from "lucide-react";
import MovieCard from "./MovieCard";
import { movies, genres } from "../data/movies";
import { cn } from "../lib/utils";

export default function MovieGrid({ onBook }) {
  const [activeGenre, setActiveGenre] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMovies = movies.filter((movie) => {
    const matchesGenre = activeGenre === "All" || movie.genre === activeGenre;
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  return (
    <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto" id="movies">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Explore Movies</h2>
          <p className="text-gray-400">Find the latest blockbusters and classic hits.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-brand-500 transition-colors" />
            <input
              type="text"
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all w-full sm:w-64"
            />
          </div>

          {/* Genre Filter Mobile Toggle */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {genres.map((genre) => (
              <button
                key={genre}
                onClick={() => setActiveGenre(genre)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
                  activeGenre === genre
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-600/20"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5"
                )}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onBook={onBook} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="bg-white/5 p-6 rounded-full mb-6">
            <Filter className="w-12 h-12 text-gray-600" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No movies found</h3>
          <p className="text-gray-400">Try adjusting your filters or search term.</p>
          <button 
            onClick={() => { setActiveGenre("All"); setSearchTerm(""); }}
            className="mt-6 text-brand-500 font-medium hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}
