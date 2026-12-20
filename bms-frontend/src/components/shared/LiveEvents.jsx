import React from "react";
import { useNavigate } from "react-router-dom";
import { eventsData } from "../../data/events";
import { useLocation } from "../../context/LocationContext";

const LiveEvents = () => {
  const navigate = useNavigate();
  const { location } = useLocation();

  const cityEvents = location
    ? eventsData.filter((e) => e.city === location)
    : eventsData;
  const displayEvents = cityEvents.length > 0 ? cityEvents : eventsData;

  return (
    <section id="live-events" className="max-w-screen-xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            The Best Of Live Events
          </h2>
          {location && (
            <p className="text-xs sm:text-sm text-gray-500">
              {cityEvents.length > 0
                ? `Events in ${location}`
                : `Popular events across India`}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {displayEvents.map((event) => (
          <div
            key={event.id}
            onClick={() => navigate(`/event/${event.id}`)}
            className="rounded-xl overflow-hidden relative group shadow-sm hover:shadow-md cursor-pointer bg-white border border-gray-100 transition"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={event.img}
                alt={event.title}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
            </div>
            <div className="p-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#f84464]">
                {event.category}
              </span>
              <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 mt-0.5">
                {event.title}
              </h3>
              <p className="text-xs text-gray-500 line-clamp-1">
                {event.city} • ₹{event.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LiveEvents;
