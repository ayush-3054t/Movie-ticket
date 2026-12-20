import React, { useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getRecommendedMovies } from "../../apis";
import { useLocation } from "../../context/LocationContext";
import { moviesData } from "../../data/movies";

const Recommended = () => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const { location } = useLocation();

  const { data: recMovies } = useQuery({
    queryKey: ["recommendedMovies"],
    queryFn: async () => await getRecommendedMovies(),
    retry: false,
  });

  const apiMovies = recMovies?.data?.topMovies;
  const sourceMovies =
    Array.isArray(apiMovies) && apiMovies.length > 0 ? apiMovies : moviesData;

  const filteredMovies = location
    ? sourceMovies.filter(
        (m) => !m.cities || m.cities.includes(location)
      )
    : sourceMovies;

  const displayMovies =
    filteredMovies.length > 0 ? filteredMovies : sourceMovies;

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full py-6 bg-white">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Recommended Movies
            </h2>
            {location && (
              <p className="text-xs sm:text-sm text-gray-500">
                Showing in {location}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate("/movies")}
            className="text-sm sm:text-base text-[#f84464] cursor-pointer hover:underline font-medium"
          >
            See All ›
          </button>
        </div>

        <div className="relative group">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => scrollByAmount(-1)}
            className="hidden md:flex items-center justify-center absolute -left-3 top-1/3 z-10 w-9 h-9 rounded-full bg-black/65 text-white hover:bg-black transition opacity-0 group-hover:opacity-100 cursor-pointer"
          >
            <FaChevronLeft size={14} />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scrollbar-thin"
          >
            {displayMovies.map((movie) => {
              const movieId = movie._id || movie.id;
              return (
                <div
                  key={movieId}
                  onClick={() => navigate(`/movie/${movieId}`)}
                  className="snap-start shrink-0 w-[165px] sm:w-[200px] md:w-[222px] rounded-xl overflow-hidden cursor-pointer bg-white border border-gray-100 shadow-sm hover:shadow-md transition"
                >
                  <div className="relative aspect-[2/3] w-full overflow-hidden bg-gray-100">
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="bg-black text-white text-xs sm:text-sm px-2.5 py-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1 font-medium">
                      <FaStar className="text-[#f84464]" size={12} />
                      {movie.rating}/10
                    </span>
                    <span className="text-gray-300 text-xs">
                      {movie.votes} Votes
                    </span>
                  </div>
                  <div className="p-2.5">
                    <h3 className="font-semibold text-sm sm:text-base text-gray-900 line-clamp-1">
                      {movie.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 line-clamp-1 mt-0.5">
                      {Array.isArray(movie.genre)
                        ? movie.genre.join(" / ")
                        : movie.genre}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => scrollByAmount(1)}
            className="hidden md:flex items-center justify-center absolute -right-3 top-1/3 z-10 w-9 h-9 rounded-full bg-black/65 text-white hover:bg-black transition opacity-0 group-hover:opacity-100 cursor-pointer"
          >
            <FaChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Recommended;
