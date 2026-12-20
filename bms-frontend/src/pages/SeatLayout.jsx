import React, { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { getShowById } from "../apis";
import screenImg from "../assets/screen.png";
import { useSeatContext } from "../context/SeatContext";
import { buildAuditoriumLayout } from "../data/theaters";
import { moviesData } from "../data/movies";

const SeatButton = ({ seat, row, isSelected, onClick }) => {
  const isBooked =
    seat.status === "BOOKED" ||
    seat.status === "occupied" ||
    seat.status === "BLOCKED";

  return (
    <button
      type="button"
      disabled={isBooked}
      onClick={onClick}
      title={`${row}${seat.number} (${isBooked ? "Booked" : isSelected ? "Selected" : "Available"})`}
      className={`w-8 h-8 sm:w-9 sm:h-9 m-[2px] rounded-md border text-xs font-medium transition ${
        isBooked
          ? "bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed"
          : isSelected
            ? "bg-[#f84464] text-white border-[#f84464] shadow-sm cursor-pointer"
            : "bg-white border-emerald-500 text-emerald-700 hover:bg-emerald-50 cursor-pointer"
      }`}
    >
      {isBooked ? "✕" : seat.number}
    </button>
  );
};

const SeatLayout = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const {
    selectedSeats,
    setSelectedSeats,
    shows: contextShow,
    setShows,
  } = useSeatContext();

  const { data: apiShow } = useQuery({
    queryKey: ["show", showId],
    queryFn: async () => await getShowById(showId),
    enabled: !contextShow && Boolean(showId),
    retry: false,
    select: (res) => res?.data,
  });

  const showData = useMemo(() => {
    if (contextShow) return contextShow;
    if (apiShow) return apiShow;
    return {
      _id: showId || "demo-show",
      date: "Today",
      startTime: "07:30 PM",
      format: "2D",
      movie: moviesData[0],
      theater: {
        name: "PVR ICON: Phoenix Palladium",
        city: "Mumbai",
        state: "Mumbai",
      },
      seatLayout: buildAuditoriumLayout(),
    };
  }, [contextShow, apiShow, showId]);

  const handleSelectSeat = (row, number) => {
    const seatId = `${row}${number}`;
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((id) => id !== seatId)
        : [...prev, seatId]
    );
  };

  const groupedTiers = useMemo(() => {
    const layout = showData?.seatLayout || [];
    return Object.entries(
      layout.reduce((acc, rowObj) => {
        if (!acc[rowObj.type]) {
          acc[rowObj.type] = { price: rowObj.price, rows: [] };
        }
        acc[rowObj.type].rows.push(rowObj);
        return acc;
      }, {})
    );
  }, [showData]);

  const totalBasePrice = useMemo(() => {
    const rowPriceMap = {};
    (showData?.seatLayout || []).forEach((r) => {
      rowPriceMap[r.row] = r.price;
    });
    return selectedSeats.reduce((sum, seatId) => {
      const row = seatId.charAt(0);
      return sum + (rowPriceMap[row] || 0);
    }, 0);
  }, [selectedSeats, showData]);

  const handleProceed = () => {
    if (!contextShow) {
      setShows(showData);
    }
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] pb-28">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-700 cursor-pointer"
              aria-label="Go back"
            >
              <FaArrowLeft size={14} />
            </button>
            <div>
              <h1 className="font-bold text-base sm:text-lg text-gray-900">
                {showData?.movie?.title}
              </h1>
              <p className="text-xs text-gray-500">
                {showData?.theater?.name} • {showData?.date} •{" "}
                {showData?.startTime}
              </p>
            </div>
          </div>

          {/* Seat Legend */}
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded border border-emerald-500 bg-white inline-block" />
              Available
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-[#f84464] inline-block" />
              Selected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-gray-200 border border-gray-300 inline-block" />
              Booked
            </span>
          </div>
        </div>
      </div>

      {/* Auditorium Seat Grid */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-8 overflow-x-auto">
          <div className="min-w-[600px] flex flex-col items-center">
            {groupedTiers.map(([type, { price, rows }]) => (
              <div key={type} className="w-full mb-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100 pb-1.5 mb-3">
                  {type} — ₹{price}
                </p>
                <div className="flex flex-col items-center gap-1.5">
                  {rows.map((rowObj) => (
                    <div
                      key={rowObj.row}
                      className="flex items-center justify-center gap-2"
                    >
                      <span className="w-6 text-xs font-semibold text-gray-400 text-right">
                        {rowObj.row}
                      </span>
                      <div className="flex items-center">
                        {rowObj.seats.map((seat) => {
                          const seatId = `${rowObj.row}${seat.number}`;
                          return (
                            <SeatButton
                              key={seatId}
                              seat={seat}
                              row={rowObj.row}
                              isSelected={selectedSeats.includes(seatId)}
                              onClick={() =>
                                handleSelectSeat(rowObj.row, seat.number)
                              }
                            />
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Screen Indicator */}
            <div className="mt-4 flex flex-col items-center">
              <img
                src={screenImg}
                alt="Cinema Screen"
                className="w-72 sm:w-96 opacity-90"
              />
              <p className="text-xs text-gray-400 mt-1">
                All eyes this way please!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Summary Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            {selectedSeats.length > 0 ? (
              <>
                <p className="text-sm font-semibold text-gray-900">
                  {selectedSeats.length}{" "}
                  {selectedSeats.length === 1 ? "Seat" : "Seats"}:{" "}
                  <span className="text-[#f84464]">
                    {selectedSeats.join(", ")}
                  </span>
                </p>
                <p className="text-xs text-gray-500">
                  Total (excl. convenience fee):{" "}
                  <span className="font-bold text-gray-900">
                    ₹{totalBasePrice}
                  </span>
                </p>
              </>
            ) : (
              <p className="text-sm text-gray-500">
                Select seats above to continue
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={selectedSeats.length === 0}
            onClick={handleProceed}
            className={`px-7 py-2.5 rounded-lg font-semibold text-sm transition ${
              selectedSeats.length > 0
                ? "bg-[#f84464] hover:bg-[#e03554] text-white cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Proceed to Pay {selectedSeats.length > 0 ? `₹${totalBasePrice}` : ""}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatLayout;
