import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaTicketAlt,
} from "react-icons/fa";
import { eventsData } from "../data/events";
import { useSeatContext } from "../context/SeatContext";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setShows, setSelectedSeats } = useSeatContext();
  const [ticketsCount, setTicketsCount] = useState(1);

  const event = eventsData.find((e) => e.id === id) || eventsData[0];

  const handleBookEvent = () => {
    const seats = Array.from({ length: ticketsCount }, (_, idx) => `GA-${idx + 1}`);
    setShows({
      _id: event.id,
      isEvent: true,
      eventPrice: event.price,
      date: event.date,
      startTime: event.time,
      movie: {
        title: event.title,
        certification: event.category,
        languages: [event.language],
        format: ["Live Event"],
        posterUrl: event.img,
      },
      theater: {
        name: event.venue,
        city: event.city,
        state: event.city,
      },
    });
    setSelectedSeats(seats);
    navigate("/checkout");
  };

  return (
    <div className="bg-[#f5f5f5] min-h-screen pb-12">
      {/* Banner */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 items-center">
          <img
            src={event.img}
            alt={event.title}
            className="w-60 sm:w-72 aspect-[4/5] object-cover rounded-xl shadow-2xl"
          />
          <div className="flex-1">
            <span className="inline-block bg-[#f84464] text-white text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide">
              {event.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold mt-3">
              {event.title}
            </h1>
            <p className="text-gray-300 mt-2 text-sm sm:text-base">
              Featuring: <span className="text-white font-medium">{event.artist}</span>
            </p>

            <div className="mt-5 space-y-2 text-sm text-gray-200">
              <p className="flex items-center gap-2">
                <FaCalendarAlt className="text-[#f84464]" />
                {event.date} at {event.time}
              </p>
              <p className="flex items-center gap-2">
                <FaClock className="text-[#f84464]" />
                Duration: {event.duration} • {event.language}
              </p>
              <p className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-[#f84464]" />
                {event.venue}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="bg-white/10 px-4 py-2 rounded-lg">
                <span className="text-xs text-gray-300 block">Ticket Price</span>
                <span className="text-xl font-bold">₹{event.price}</span>
              </div>

              <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
                <span className="text-xs text-gray-300">Qty:</span>
                <select
                  value={ticketsCount}
                  onChange={(e) => setTicketsCount(Number(e.target.value))}
                  className="bg-gray-800 text-white rounded px-2 py-1 text-sm outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleBookEvent}
                className="bg-[#f84464] hover:bg-[#e03554] text-white font-semibold px-7 py-3 rounded-lg inline-flex items-center gap-2 cursor-pointer transition"
              >
                <FaTicketAlt />
                Book Tickets
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-3">About the Event</h2>
          <p className="text-gray-700 leading-relaxed">{event.description}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Highlights</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            {event.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f84464]" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
