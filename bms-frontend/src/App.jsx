import { Route, Routes, useMatch } from "react-router-dom";
import Header from "./components/shared/Header";
import Footer from "./components/shared/Footer";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import EventDetails from "./pages/EventDetails";
import BookShowtimes from "./pages/BookShowtimes";
import Profile from "./pages/Profile";
import SeatLayout from "./pages/SeatLayout";
import Checkout from "./pages/Checkout";
import { Toaster } from "react-hot-toast";
import { useLoadUser } from "./hooks/useLoadUser";
import FullScreenLoader from "./components/shared/FullScreenLoader";

const App = () => {
  const { isLoading } = useLoadUser();

  const isLegacySeatLayout = useMatch(
    "/movies/:movieId/:movieName/:state/theater/:theaterId/show/:showId/seat-layout"
  );
  const isNewSeatLayout = useMatch("/seat-layout/:showId");
  const isLegacyCheckout = useMatch("/shows/:showId/:state/checkout");
  const isNewCheckout = useMatch("/checkout");

  const hideChrome = Boolean(
    isLegacySeatLayout || isNewSeatLayout || isLegacyCheckout || isNewCheckout
  );

  if (isLoading) {
    return <FullScreenLoader />;
  }

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontSize: "14px",
          },
        }}
      />
      <div className="flex flex-col min-h-screen">
        {!hideChrome && <Header />}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/book/:movieId" element={<BookShowtimes />} />
            <Route path="/seat-layout/:showId" element={<SeatLayout />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/profile/:id" element={<Profile />} />

            {/* Legacy routes kept for compatibility */}
            <Route
              path="/movies/:state/:movieName/:id/ticket"
              element={<MovieDetails />}
            />
            <Route
              path="/movies/:movieId/:movieName/:state/theater/:theaterId/show/:showId/seat-layout"
              element={<SeatLayout />}
            />
            <Route path="/shows/:showId/:state/checkout" element={<Checkout />} />
          </Routes>
        </main>
        {!hideChrome && <Footer />}
      </div>
    </>
  );
};

export default App;
