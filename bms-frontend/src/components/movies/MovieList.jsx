import React from "react";
import { languages } from "../../utils/constants";
import MovieCard from "./MovieCard";

const MovieList = ({ allMovies, selectedLang = "All", onSelectLang, city }) => {
  const filterLanguages = ["All", ...languages];

  return (
    <div className="w-full md:w-3/4 p-4">
      <div className="mb-3">
        <h2 className="text-2xl font-bold text-gray-900">
          Movies {city ? `in ${city}` : ""}
        </h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {filterLanguages.map((lang) => {
          const active = selectedLang === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => onSelectLang?.(lang)}
              className={`py-1 px-3.5 rounded-full text-sm cursor-pointer border transition ${
                active
                  ? "bg-[#f84464] text-white border-[#f84464]"
                  : "bg-white border-gray-200 text-[#f74362] hover:bg-gray-100"
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>

      {allMovies?.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {allMovies.map((movie) => (
            <MovieCard key={movie._id || movie.id} {...movie} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg p-8 text-center text-gray-500">
          No movies match the selected filter.
        </div>
      )}
    </div>
  );
};

export default MovieList;
