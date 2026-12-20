import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTicketAlt } from "react-icons/fa";
import { calculateTotalPrice } from "../utils";
import { useAuth } from "../context/AuthContext";
import { useSeatContext } from "../context/SeatContext";

export const QrCodeSvg = ({ value = "BMS", size = 112 }) => {
  const cells = 9;
  const seed = value
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${cells} ${cells}`}
      className="border border-gray-200 rounded bg-white p-1"
      aria-label={`QR code for ${value}`}
    >
      {Array.from({ length: cells * cells }).map((_, idx) => {
        const x = idx % cells;
        const y = Math.floor(idx / cells);
        const isCorner =
          (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5);
        const filled = isCorner || (seed + x * 7 + y * 13) % 3 === 0;
        return filled ? (
          <rect
            key={idx}
            x={x}
            y={y}
            width={1}
            height={1}
            fill="#111827"
          />
        ) : null;
      })}
    </svg>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const { user, auth } = useAuth();
  const {
    selectedSeats,
    shows: showData,
    setSelectedSeats,
    addBooking,
  } = useSeatContext();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [confirmedTicket, setConfirmedTicket] = useState(null);

  useEffect(() => {
    if (!confirmedTicket && (!showData || selectedSeats.length === 0)) {
      navigate("/");
    }
  }, [confirmedTicket, showData, selectedSeats, navigate]);

  const { base, tax, total } = useMemo(() => {
    if (!showData || selectedSeats.length === 0) {
      return { base: 0, tax: 0, total: 0 };
    }
    if (showData.isEvent && showData.eventPrice) {
      const eventBase = showData.eventPrice * selectedSeats.length;
      const eventTax = +(eventBase * 0.05).toFixed(2);
      return {
        base: eventBase,
        tax: eventTax,
        total: +(eventBase + eventTax).toFixed(2),
      };
    }
    if (showData.seatLayout) {
      const rowPriceMap = {};
      showData.seatLayout.forEach((r) => {
        rowPriceMap[r.row] = r.price;
      });
      const layoutBase = selectedSeats.reduce(
        (sum, seatId) => sum + (rowPriceMap[seatId.charAt(0)] || 0),
        0
      );
      const layoutTax = +(layoutBase * 0.05).toFixed(2);
      return {
        base: layoutBase,
        tax: layoutTax,
        total: +(layoutBase + layoutTax).toFixed(2),
      };
    }
    return calculateTotalPrice(selectedSeats);
  }, [showData, selectedSeats]);

  const handleConfirmBooking = () => {
    const bookingId = `BMS-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      100 + Math.random() * 900
    )}`;
    const ticket = {
      id: bookingId,
      title: showData?.movie?.title,
      poster: showData?.movie?.posterUrl,
      format: Array.isArray(showData?.movie?.format)
        ? showData.movie.format.join(", ")
        : showData?.format || "2D",
      cinema: `${showData?.theater?.name}, ${showData?.theater?.city}`,
      datetime: `${showData?.date} • ${showData?.startTime}`,
      seats: selectedSeats.join(", "),
      quantity: selectedSeats.length,
      ticket: base,
      fee: tax,
      total,
      paymentMethod,
      bookingTime: new Date().toLocaleString("en-IN"),
      status: "Upcoming",
    };

    addBooking(ticket);
    setConfirmedTicket(ticket);
    setSelectedSeats([]);
  };

  if (confirmedTicket) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] py-10 px-4">
        <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="bg-emerald-600 text-white px-6 py-5 flex items-center gap-3">
            <FaCheckCircle size={26} />
            <div>
              <h1 className="text-xl font-bold">Booking Confirmed!</h1>
              <p className="text-xs text-emerald-100">
                Your digital e-ticket is ready below
              </p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="flex gap-4 items-start">
              <img
                src={confirmedTicket.poster}
                alt={confirmedTicket.title}
                className="w-20 h-28 object-cover rounded-lg shadow"
              />
              <div className="flex-1">
                <h2 className="text-lg font-bold text-gray-900">
                  {confirmedTicket.title}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {confirmedTicket.format}
                </p>
                <p className="text-sm text-gray-700 mt-2 font-medium">
                  {confirmedTicket.cinema}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {confirmedTicket.datetime}
                </p>
                <p className="text-sm font-semibold text-[#f84464] mt-2">
                  Seats: {confirmedTicket.seats} ({confirmedTicket.quantity}{" "}
                  {confirmedTicket.quantity === 1 ? "Ticket" : "Tickets"})
                </p>
              </div>
            </div>

            <div className="border-t border-dashed border-gray-300 pt-5 flex items-center justify-between gap-4">
              <div className="space-y-1 text-sm">
                <p className="text-xs text-gray-400 uppercase font-semibold">
                  Booking ID
                </p>
                <p className="font-mono font-bold text-gray-900">
                  {confirmedTicket.id}
                </p>
                <p className="text-xs text-gray-500 pt-1">
                  Paid via {confirmedTicket.paymentMethod} •{" "}
                  <span className="font-semibold text-gray-900">
                    ₹{confirmedTicket.total.toFixed(2)}
                  </span>
                </p>
              </div>
              <QrCodeSvg value={confirmedTicket.id} size={96} />
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  navigate(
                    auth ? `/profile/${user?._id || "me"}` : "/profile/me",
                    { state: { tab: "Your Orders" } }
                  )
                }
                className="flex-1 bg-[#f84464] hover:bg-[#e03554] text-white font-semibold py-2.5 rounded-lg cursor-pointer transition text-sm"
              >
                View My Bookings
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-2.5 rounded-lg cursor-pointer transition text-sm"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] py-8 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left: Summary & Payment */}
        <div className="md:col-span-2 space-y-5">
          <div className="bg-white rounded-xl p-5 shadow-sm flex gap-4">
            <img
              src={showData?.movie?.posterUrl}
              alt={showData?.movie?.title}
              className="w-20 h-28 rounded-lg object-cover shrink-0"
            />
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {showData?.movie?.title}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                {showData?.movie?.certification} •{" "}
                {showData?.movie?.languages?.join(", ")} •{" "}
                {Array.isArray(showData?.movie?.format)
                  ? showData.movie.format.join(", ")
                  : showData?.format}
              </p>
              <p className="text-sm text-gray-700 mt-2 font-medium">
                {showData?.theater?.name}, {showData?.theater?.city}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {showData?.date} at {showData?.startTime}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-3">Payment Method</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {["UPI", "Credit / Debit Card", "Net Banking"].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`border rounded-lg px-4 py-3 text-sm font-medium cursor-pointer transition ${
                    paymentMethod === method
                      ? "border-[#f84464] bg-pink-50 text-[#f84464]"
                      : "border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Price Breakdown */}
        <div className="bg-white rounded-xl p-5 shadow-sm h-fit space-y-4">
          <h3 className="font-bold text-gray-900 flex items-center gap-2">
            <FaTicketAlt className="text-[#f84464]" />
            Booking Summary
          </h3>

          <div className="text-sm space-y-2 border-b border-gray-100 pb-3">
            <div className="flex justify-between text-gray-600">
              <span>Seats ({selectedSeats.length})</span>
              <span className="font-medium text-gray-900">
                {selectedSeats.join(", ")}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Ticket(s) Price</span>
              <span>₹{base.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Convenience Fee (5%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between text-base font-bold text-gray-900">
            <span>Amount Payable</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <button
            type="button"
            onClick={handleConfirmBooking}
            className="w-full bg-[#f84464] hover:bg-[#e03554] text-white font-semibold py-3 rounded-lg cursor-pointer transition"
          >
            Confirm & Pay ₹{total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
