import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import {
  bookTicket,
  cancelBooking,
  getMyBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", auth, bookTicket);
router.get("/", auth, getMyBookings);
router.delete("/:id", auth, cancelBooking);

export default router;
