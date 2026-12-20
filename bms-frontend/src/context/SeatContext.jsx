import { createContext, useContext, useState } from "react";

const SeatContext = createContext();

export const SeatContextProvider = ({ children }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [shows, setShows] = useState(null);
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem("bms_bookings");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const addBooking = (booking) => {
    setBookings((prev) => {
      const updated = [booking, ...prev];
      try {
        localStorage.setItem("bms_bookings", JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  return (
    <SeatContext.Provider
      value={{
        shows,
        setShows,
        selectedSeats,
        setSelectedSeats,
        bookings,
        addBooking,
      }}
    >
      {children}
    </SeatContext.Provider>
  );
};

export const useSeatContext = () => useContext(SeatContext);
