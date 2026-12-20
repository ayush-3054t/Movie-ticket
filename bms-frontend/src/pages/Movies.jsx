import React, { useState } from "react";
import BannerSlider from "../components/shared/BannerSlider";
import MovieFilter from "../components/movies/MovieFilter";
import MovieList from "../components/movies/MovieList";
import { useQuery } from "@tanstack/react-query";
import { getAllMovies } from "../apis";
import { moviesData } from "../data/movies";
import { useLocation } from "../context/LocationContext";

const Movies = () => {
  const { location } = useLocation();
  const [selectedLang, setSelectedLang] = useState("All");

  const { data: apiMovies } = useQuery({
    queryKey: ["allMovies"],
    queryFn: async () => await getAllMovies(),
    retry: false,
    select: (res) => res?.data?.movies,
  });

  const baseMovies =
    Array.isArray(apiMovies) && apiMovies.length > 0 ? apiMovies : moviesData;

  const cityMovies = location
    ? baseMovies.filter((m) => !m.cities || m.cities.includes(location))
    : baseMovies;

  const visibleMovies = (cityMovies.length > 0 ? cityMovies : baseMovies).filter(
    (m) => selectedLang === "All" || m.languages?.includes(selectedLang)
  );

  return (
    <div>
      <BannerSlider />
      <div className="flex flex-col md:flex-row bg-[#f5f5f5] min-h-screen px-4 lg:px-16 pb-10 pt-8">
        <MovieFilter />
        <MovieList
          allMovies={visibleMovies}
          selectedLang={selectedLang}
          onSelectLang={setSelectedLang}
          city={location}
        />
      </div>
    </div>
  );
};

export default Movies;
