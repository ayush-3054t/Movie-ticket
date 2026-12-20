import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MovieCard = (movie) => {
  const navigate = useNavigate();
  const movieId = movie._id || movie.id;

  return (
    <div
      onClick={() => navigate(`/movie/${movieId}`)}
      className="cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100"
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-gray-100">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="bg-black text-white text-xs px-2.5 py-1.5 flex items-center justify-between">
        <span className="flex items-center gap-1 font-medium">
          <FaStar className="text-[#f84464]" size={11} />
          {movie.rating}/10
        </span>
        <span className="text-gray-300">{movie.votes} Votes</span>
      </div>
      <div className="p-2.5">
        <p className="font-semibold text-sm text-gray-900 line-clamp-1">
          {movie.title}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">{movie.certification}</p>
        <p className="text-xs text-gray-500 truncate mt-0.5">
          {movie.languages?.join(" | ")}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
