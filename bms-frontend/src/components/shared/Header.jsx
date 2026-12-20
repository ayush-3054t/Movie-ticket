import { useEffect, useMemo, useRef, useState } from "react";
import mainLogo from "../../assets/main-icon.png";
import { FaChevronDown, FaMapMarkerAlt, FaSearch, FaStar, FaUser } from "react-icons/fa";
import { useLocation } from "../../context/LocationContext";
import { useNavigate } from "react-router-dom";
import SignInModel from "./SignInModel";
import { useAuth } from "../../context/AuthContext";
import { moviesData } from "../../data/movies";
import { eventsData } from "../../data/events";

const Header = () => {
  const { location, setLocation, cities } = useLocation();
  const { toggleModal, auth, user } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);

  const searchRef = useRef(null);
  const cityRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (cityRef.current && !cityRef.current.contains(e.target)) {
        setCityOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setCityOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matchedMovies = moviesData
      .filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.genre.some((g) => g.toLowerCase().includes(q)) ||
          m.languages.some((l) => l.toLowerCase().includes(q))
      )
      .map((m) => ({
        id: m.id,
        type: "Movie",
        title: m.title,
        subtitle: m.genre.join(" / "),
        meta: `★ ${m.rating}`,
        thumb: m.posterUrl,
        to: `/movie/${m.id}`,
      }));

    const matchedEvents = eventsData
      .filter(
        (ev) =>
          ev.title.toLowerCase().includes(q) ||
          ev.category.toLowerCase().includes(q) ||
          ev.city.toLowerCase().includes(q)
      )
      .map((ev) => ({
        id: ev.id,
        type: "Event",
        title: ev.title,
        subtitle: `${ev.category} • ${ev.city}`,
        meta: `₹${ev.price}`,
        thumb: ev.img,
        to: `/event/${ev.id}`,
      }));

    return [...matchedMovies, ...matchedEvents].slice(0, 8);
  }, [searchQuery]);

  const handleSelectResult = (item) => {
    setSearchQuery("");
    setSearchOpen(false);
    navigate(item.to);
  };

  return (
    <header className="w-full text-sm bg-white border-b border-gray-100 sticky top-0 z-40">
      {/* Top navbar */}
      <div className="px-4 md:px-8">
        <div className="max-w-screen-xl mx-auto flex flex-wrap justify-between items-center gap-3 py-3">
          {/* Left Part: Logo + Live Search */}
          <div className="flex items-center gap-4 flex-1 min-w-[240px]">
            <img
              src={mainLogo}
              alt="bookMyScreen"
              className="h-8 object-contain cursor-pointer shrink-0"
              onClick={() => navigate("/")}
            />

            <div ref={searchRef} className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
                className="w-full border border-gray-300 focus:border-[#f84464] rounded-md pl-3.5 pr-9 py-1.5 text-sm outline-none transition"
              />
              <FaSearch className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />

              {searchOpen && searchQuery.trim() && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-80 overflow-y-auto">
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <button
                        key={`${item.type}-${item.id}`}
                        type="button"
                        onClick={() => handleSelectResult(item)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 text-left border-b border-gray-100 last:border-b-0 cursor-pointer"
                      >
                        <img
                          src={item.thumb}
                          alt={item.title}
                          className="w-9 h-12 object-cover rounded shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-gray-900 truncate">
                              {item.title}
                            </span>
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-pink-50 text-[#f84464] shrink-0">
                              {item.type}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-gray-700 shrink-0 flex items-center gap-1">
                          {item.type === "Movie" && (
                            <FaStar className="text-[#f84464]" size={11} />
                          )}
                          {item.meta.replace("★ ", "")}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-gray-500">
                      No movies or events found for "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Part: City Selector + Auth */}
          <div className="flex items-center gap-4 sm:gap-5">
            <div ref={cityRef} className="relative">
              <button
                type="button"
                onClick={() => setCityOpen((prev) => !prev)}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-800 hover:text-[#f84464] cursor-pointer py-1 px-2 rounded hover:bg-gray-50"
              >
                <FaMapMarkerAlt className="text-[#f84464]" size={13} />
                <span>{location || "Select City"}</span>
                <FaChevronDown size={10} className="text-gray-500" />
              </button>

              {cityOpen && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-1">
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Select City
                  </p>
                  {cities.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setLocation(city);
                        setCityOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-pink-50 hover:text-[#f84464] flex items-center justify-between ${
                        location === city
                          ? "font-semibold text-[#f84464] bg-pink-50/50"
                          : "text-gray-700"
                      }`}
                    >
                      <span>{city}</span>
                      {location === city && <span className="text-xs">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {auth ? (
              <button
                type="button"
                onClick={() => navigate(`/profile/${user?._id || "me"}`)}
                className="flex items-center gap-2 text-sm font-medium text-gray-800 hover:text-[#f84464] cursor-pointer"
              >
                <span className="border rounded-full border-gray-300 p-1.5">
                  <FaUser className="text-gray-600" size={12} />
                </span>
                <span className="hidden sm:inline">
                  Hi, {user?.name?.split(" ")[0] || "Guest"}
                </span>
              </button>
            ) : (
              <button
                type="button"
                className="bg-[#f84464] hover:bg-[#e03554] cursor-pointer text-white px-4 py-1.5 rounded text-sm font-medium transition"
                onClick={() => toggleModal()}
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom navbar */}
      <div className="bg-[#f2f2f2] px-4 md:px-8">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center py-2 text-gray-700 overflow-x-auto gap-6">
          <div className="flex items-center space-x-6 font-medium shrink-0">
            <span
              className="cursor-pointer hover:text-[#f84464]"
              onClick={() => navigate("/movies")}
            >
              Movies
            </span>
            <span
              className="cursor-pointer hover:text-[#f84464]"
              onClick={() => navigate("/movies")}
            >
              Stream
            </span>
            <span
              className="cursor-pointer hover:text-[#f84464]"
              onClick={() => navigate("/#live-events")}
            >
              Events
            </span>
            <span
              className="cursor-pointer hover:text-[#f84464]"
              onClick={() => navigate("/event/evt-4")}
            >
              Plays
            </span>
            <span
              className="cursor-pointer hover:text-[#f84464]"
              onClick={() => navigate("/event/evt-5")}
            >
              Sports
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6 text-xs sm:text-sm shrink-0">
            {auth && (
              <span
                className="cursor-pointer hover:text-[#f84464] font-medium"
                onClick={() => navigate(`/profile/${user?._id || "me"}`)}
              >
                My Bookings
              </span>
            )}
            <span className="cursor-pointer hover:underline">ListYourShow</span>
            <span className="cursor-pointer hover:underline">Offers</span>
            <span className="cursor-pointer hover:underline">Gift Cards</span>
          </div>
        </div>
      </div>

      <SignInModel />
    </header>
  );
};

export default Header;
