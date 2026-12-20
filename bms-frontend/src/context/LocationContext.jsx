import { createContext, useContext, useEffect, useState } from "react";
import { CITIES } from "../data/movies";

const LocationContext = createContext({
  location: "Mumbai",
  setLocation: () => {},
  cities: CITIES,
  loading: false,
  error: null,
});

export const LocationProvide = ({ children }) => {
  const [location, setLocationState] = useState(() => {
    try {
      return localStorage.getItem("bms_city") || "Mumbai";
    } catch {
      return "Mumbai";
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const setLocation = (city) => {
    setLocationState(city);
    try {
      localStorage.setItem("bms_city", city);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (localStorage.getItem("bms_city")) return;
    if (!navigator?.geolocation) return;

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const detected =
            data?.address?.city ||
            data?.address?.state_district ||
            data?.address?.state ||
            "";
          const matched = CITIES.find((c) =>
            detected.toLowerCase().includes(c.split("-")[0].toLowerCase())
          );
          if (matched) setLocation(matched);
        } catch {
          setError("Failed to detect city");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
      }
    );
  }, []);

  return (
    <LocationContext.Provider
      value={{ location, setLocation, cities: CITIES, loading, error }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
