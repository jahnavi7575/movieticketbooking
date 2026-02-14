import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";
import { getMovies, addMovie, deleteMovie } from "../controllers/movieController.js";

const router = express.Router();

router.get("/", getMovies);
router.post("/", auth, adminOnly, addMovie);
router.delete("/:id", auth, adminOnly, deleteMovie);

export default router;
