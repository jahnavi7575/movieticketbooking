import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";

const BookTicket = () => {
  const { id } = useParams();
  const [seats, setSeats] = useState(1);
  const nav = useNavigate();

  const book = async () => {
    await api.post("/bookings", { movieId: id, seats });
    nav("/");
  };

  return (
    <div className="container mt-4">
      <h3>Book Tickets</h3>

      <input
        type="number"
        min="1"
        className="form-control w-25 my-3"
        value={seats}
        onChange={(e) => setSeats(e.target.value)}
      />

      <button className="btn btn-dark" onClick={book}>
        Confirm Booking
      </button>
    </div>
  );
};

export default BookTicket;
