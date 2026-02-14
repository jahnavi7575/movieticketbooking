import Booking from "../models/Booking.js";

export const bookTicket = async (req, res) => {
  const { movieId, seats } = req.body;

  const booking = await Booking.create({
    user: req.user.id,
    movie: movieId,
    seats,
    date: new Date()
  });

  res.json(booking);
};

export const cancelBooking = async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking cancelled" });
};

export const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id }).populate("movie");
  res.json(bookings);
};
