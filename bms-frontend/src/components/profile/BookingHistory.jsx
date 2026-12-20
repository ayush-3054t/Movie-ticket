import React from "react";
import { ordersData } from "../../utils/constants";
import { MdChair } from "react-icons/md";
import { useSeatContext } from "../../context/SeatContext";
import { QrCodeSvg } from "../../pages/Checkout";

const BookingCard = ({ order, badge }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
    <div className="p-5 flex flex-col sm:flex-row items-start gap-5">
      <img
        src={order.poster}
        alt={order.title}
        className="w-24 h-36 object-cover rounded-lg shrink-0"
      />

      <div className="hidden sm:block h-36 border-l border-dashed border-gray-300" />

      <div className="flex-1 w-full">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="font-bold text-lg text-gray-900">{order.title}</p>
            <p className="text-xs text-gray-500">{order.format}</p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                badge === "Upcoming"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {badge}
            </span>
            <span className="text-xs font-medium text-gray-500">M-Ticket</span>
          </div>
        </div>

        <p className="text-sm font-semibold text-gray-700 mt-2">
          {order.datetime} — {order.cinema}
        </p>
        <p className="text-xs text-gray-500 mt-1">Quantity: {order.quantity}</p>
        <p className="text-sm font-semibold text-[#f84464] mt-2 flex items-center gap-1.5">
          <MdChair size={18} />
          {order.seats}
        </p>
      </div>

      <div className="shrink-0 flex flex-col items-center">
        <QrCodeSvg value={String(order.id)} size={76} />
        <span className="text-[10px] text-gray-400 mt-1 font-mono">
          {order.id}
        </span>
      </div>
    </div>

    <div className="bg-gray-50 border-t border-gray-100 px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
      <div className="flex flex-wrap gap-6">
        <div>
          <p className="font-semibold text-gray-700">Booking Date & Time</p>
          <p>{order.bookingTime}</p>
        </div>
        <div>
          <p className="font-semibold text-gray-700">Payment Method</p>
          <p>{order.paymentMethod}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-gray-500">
          Ticket ₹{Number(order.ticket).toFixed(2)} + Fee ₹
          {Number(order.fee).toFixed(2)}
        </p>
        <p className="text-lg font-bold text-gray-900">
          ₹{Number(order.total).toFixed(2)}
        </p>
      </div>
    </div>
  </div>
);

const BookingHistory = () => {
  const { bookings } = useSeatContext();

  return (
    <div className="px-2 sm:px-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">My Bookings</h3>

      {bookings.length > 0 && (
        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-3">
            Upcoming E-Tickets ({bookings.length})
          </h4>
          {bookings.map((order) => (
            <BookingCard key={order.id} order={order} badge="Upcoming" />
          ))}
        </div>
      )}

      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
          Past Orders ({ordersData.length})
        </h4>
        {ordersData.map((order) => (
          <BookingCard key={order.id} order={order} badge="Past" />
        ))}
      </div>
    </div>
  );
};

export default BookingHistory;
