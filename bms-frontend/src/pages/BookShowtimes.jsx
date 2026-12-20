import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle, FaMapMarkerAlt } from "react-icons/fa";
import { moviesData } from "../data/movies";
import { buildAuditoriumLayout, theatersData } from "../data/theaters";
import { useLocation } from "../context/LocationContext";
import { useSeatContext } from "../context/SeatContext";

const buildDateOptions = () => {
  const options = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    const label =
      i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { weekday: "short" });
    options.push({
      key: `${dd}-${mm}-${yyyy}`,
      dayLabel: label,
      dateNum: dd,
      month: d.toLocaleDateString("en-IN", { month: "short" }),
    });
  }
  return options;
};

const AVAILABILITY_STYLES = {
  AVAILABLE:
    "border-emerald-500 text-emerald-600 hover:bg-emerald-50 cursor-pointer",
  FAST_FILLING:
    "border-amber-500 text-amber-600 hover:bg-amber-50 cursor-pointer",
  SOLD_OUT:
    "border-gray-300 text-gray-400 bg-gray-100 cursor-not-allowed line-through",
};

const BookShowtimes = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const { location } = useLocation();
  const { setShows, setSelectedSeats } = useSeatContext();

  const movie =
    moviesData.find((m) => m._id === movieId || m.id === movieId) || moviesData[0];

  const dates = useMemo(() => buildDateOptions(), []);
  const [selectedDate, setSelectedDate] = useState(dates[0].key);
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [selectedFormat, setSelectedFormat] = useState("All");
  const [priceRange, setPriceRange] = useState("All");

  const cityTheaters = useMemo(() => {
    const matching = theatersData.filter((t) => t.city === location);
    return matching.length > 0 ? matching : theatersData;
  }, [location]);

  const filteredTheaters = useMemo(() => {
    return cityTheaters
      .map((theater) => {
        const shows = theater.shows.filter((show) => {
          const langOk =
            selectedLanguage === "All" || show.language === selectedLanguage;
          const fmtOk =
            selectedFormat === "All" || show.format === selectedFormat;
          let priceOk = true;
          if (priceRange === "Under250") priceOk = show.minPrice <= 250;
          else if (priceRange === "250to400")
            priceOk = show.minPrice >= 250 && show.minPrice <= 400;
          else if (priceRange === "Above400") priceOk = show.minPrice > 400;
          return langOk && fmtOk && priceOk;
        });
        return { ...theater, shows };
      })
      .filter((t) => t.shows.length > 0);
  }, [cityTheaters, selectedLanguage, selectedFormat, priceRange]);

  const handleSelectShow = (theater, show) => {
    if (show.availability === "SOLD_OUT") return;

    setSelectedSeats([]);
    setShows({
      _id: show.showId,
      date: selectedDate,
      startTime: show.startTime,
      format: show.format,
      audioType: "Dolby Atmos",
      movie,
      theater: {
        _id: theater._id,
        name: theater.name,
        city: theater.city,
        state: theater.state,
        location: theater.location,
      },
      seatLayout: buildAuditoriumLayout(),
    });
    navigate(`/seat-layout/${show.showId}`);
  };

  return (
    <div className="bg-[#f5f5f5] min-h-screen pb-12">
      {/* Movie Title Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-5">
          <button
            type="button"
            onClick={() => navigate(`/movie/${movie._id || movie.id}`)}
            className="text-xs text-gray-500 hover:text-[#f84464] inline-flex items-center gap-1.5 mb-2 cursor-pointer"
          >
            <FaArrowLeft size={11} /> Back to movie details
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {movie.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-gray-600">
            <span className="border border-gray-400 rounded-full px-2 py-0.5 font-semibold">
              {movie.certification}
            </span>
            {movie.genre?.map((g) => (
              <span
                key={g}
                className="bg-gray-100 px-2.5 py-0.5 rounded-full"
              >
                {g}
              </span>
            ))}
            <span>• {movie.duration}</span>
          </div>
        </div>

        {/* Date Picker & Filters */}
        <div className="border-t border-gray-100 bg-white">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* 7-day horizontal date strip */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {dates.map((d) => {
                const active = selectedDate === d.key;
                return (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => setSelectedDate(d.key)}
                    className={`shrink-0 px-3.5 py-2 rounded-lg text-center cursor-pointer transition border ${
                      active
                        ? "bg-[#f84464] text-white border-[#f84464]"
                        : "bg-white text-gray-700 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <p className="text-[11px] uppercase font-medium">
                      {d.dayLabel}
                    </p>
                    <p className="text-sm font-bold">{d.dateNum}</p>
                    <p className="text-[11px] uppercase">{d.month}</p>
                  </button>
                );
              })}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700 outline-none cursor-pointer"
              >
                <option value="All">All Languages</option>
                {(movie.languages || ["Hindi", "English"]).map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>

              <select
                value={selectedFormat}
                onChange={(e) => setSelectedFormat(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700 outline-none cursor-pointer"
              >
                <option value="All">All Formats</option>
                {(movie.format || ["2D", "3D", "IMAX"]).map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>

              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700 outline-none cursor-pointer"
              >
                <option value="All">All Prices</option>
                <option value="Under250">Under ₹250</option>
                <option value="250to400">₹250 - ₹400</option>
                <option value="Above400">Above ₹400</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Availability Legend */}
      <div className="max-w-6xl mx-auto px-4 mt-5">
        <div className="bg-white rounded-t-xl px-4 py-2.5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
          <span className="flex items-center gap-1.5 font-medium">
            <FaMapMarkerAlt className="text-[#f84464]" />
            Theaters in {location || "Your City"}
          </span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Available
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              Fast Filling
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
              Sold Out
            </span>
          </div>
        </div>

        {/* Theater List */}
        <div className="bg-white rounded-b-xl divide-y divide-gray-100 shadow-sm">
          {filteredTheaters.length > 0 ? (
            filteredTheaters.map((theater) => (
              <div
                key={theater._id}
                className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="md:w-1/3">
                  <h3 className="font-semibold text-gray-900">{theater.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {theater.location}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {theater.amenities.map((a) => (
                      <span
                        key={a}
                        className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded inline-flex items-center gap-1"
                      >
                        <FaCheckCircle size={9} />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-1 flex flex-wrap gap-3">
                  {theater.shows.map((show) => (
                    <button
                      key={show.showId}
                      type="button"
                      disabled={show.availability === "SOLD_OUT"}
                      onClick={() => handleSelectShow(theater, show)}
                      className={`border rounded-lg px-4 py-2 text-center transition min-w-[110px] ${
                        AVAILABILITY_STYLES[show.availability]
                      }`}
                    >
                      <p className="text-sm font-semibold">{show.startTime}</p>
                      <p className="text-[10px] uppercase tracking-wide">
                        {show.format} • {show.language}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500 text-sm">
              No showtimes match your selected filters. Try clearing a filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookShowtimes;
