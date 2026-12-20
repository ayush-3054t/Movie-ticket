import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { FaClock, FaShareAlt, FaStar, FaTicketAlt } from "react-icons/fa";
import { getMoviesById } from "../apis";
import { moviesData } from "../data/movies";
import { formatReleaseDate } from "../utils";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: apiRes } = useQuery({
    queryKey: ["movie", id],
    queryFn: async () => await getMoviesById(id),
    retry: false,
  });

  const apiMovie = apiRes?.data?.movie;
  const mockMovie = moviesData.find((m) => m._id === id || m.id === id);
  const movie = apiMovie || mockMovie || moviesData[0];
  const movieId = movie._id || movie.id;

  const handleShare = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Backdrop */}
      <div
        className="relative text-white px-4 py-10 md:py-14"
        style={{
          backgroundImage: `url(${movie.backdropUrl || movie.posterUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/65" />

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-start">
          {/* Poster */}
          <div className="w-44 sm:w-56 shrink-0 mx-auto md:mx-0">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-full rounded-xl shadow-2xl aspect-[2/3] object-cover border border-white/10"
            />
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
                {movie.title}
              </h1>
              <button
                type="button"
                onClick={handleShare}
                className="bg-white/10 hover:bg-white/20 px-3 py-2 rounded-lg text-xs sm:text-sm flex items-center gap-2 cursor-pointer shrink-0"
              >
                <FaShareAlt size={13} />
                Share
              </button>
            </div>

            {/* Rating Pill */}
            <div className="mt-4 inline-flex items-center gap-4 bg-[#2b2b2b] px-4 py-2.5 rounded-lg">
              <div className="flex items-center gap-1.5">
                <FaStar className="text-[#f84464]" size={18} />
                <span className="text-lg font-bold">{movie.rating}/10</span>
              </div>
              <span className="text-sm text-gray-300">{movie.votes} Votes</span>
            </div>

            {/* Format & Languages */}
            <div className="flex flex-wrap items-center gap-2 mt-4 text-xs sm:text-sm">
              {movie.format?.map((fmt) => (
                <span
                  key={fmt}
                  className="bg-white text-gray-900 font-semibold px-2.5 py-1 rounded"
                >
                  {fmt}
                </span>
              ))}
              {movie.languages?.map((lang) => (
                <span
                  key={lang}
                  className="bg-white/15 text-white px-2.5 py-1 rounded"
                >
                  {lang}
                </span>
              ))}
            </div>

            {/* Metadata */}
            <p className="mt-4 text-sm text-gray-300 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <FaClock size={12} /> {movie.duration}
              </span>
              <span>•</span>
              <span>{movie.genre?.join(", ")}</span>
              <span>•</span>
              <span>{movie.certification}</span>
              {movie.releaseDate && (
                <>
                  <span>•</span>
                  <span>{formatReleaseDate(movie.releaseDate)}</span>
                </>
              )}
            </p>

            {/* Book Tickets CTA */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => navigate(`/book/${movieId}`)}
                className="bg-[#f84464] hover:bg-[#e03554] text-white font-semibold px-8 py-3 rounded-lg text-base inline-flex items-center gap-2 shadow-lg cursor-pointer transition"
              >
                <FaTicketAlt />
                Book Tickets
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Synopsis + Cast & Crew */}
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            About the movie
          </h2>
          <p className="text-gray-700 leading-relaxed max-w-4xl">
            {movie.description}
          </p>
        </section>

        {movie.cast?.length > 0 && (
          <section className="border-t border-gray-200 pt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Cast</h2>
            <div className="flex flex-wrap gap-6">
              {movie.cast.map((person) => (
                <div key={person.name} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">
                    {person.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      {person.name}
                    </p>
                    <p className="text-xs text-gray-500">as {person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {movie.crew?.length > 0 && (
          <section className="border-t border-gray-200 pt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Crew</h2>
            <div className="flex flex-wrap gap-6">
              {movie.crew.map((person) => (
                <div key={person.name} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-pink-50 text-[#f84464] border border-pink-200 flex items-center justify-center font-bold text-sm">
                    {person.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      {person.name}
                    </p>
                    <p className="text-xs text-gray-500">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
