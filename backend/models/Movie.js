import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  poster: String,
  description: String,
  rating: Number,
  year: Number
});

export default mongoose.model("Movie", movieSchema);
