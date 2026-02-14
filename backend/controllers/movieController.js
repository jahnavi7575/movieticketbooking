import Movie from "../models/Movie.js";

export const getMovies = async (req, res) => {
  const { page = 1, limit = 6, search = "", genre = "", sort = "year" } =
    req.query;

  const filters = {
    title: { $regex: search, $options: "i" },
    ...(genre && { genre }),
  };

  const movies = await Movie.find(filters)
    .sort({ [sort]: 1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Movie.countDocuments(filters);

  res.json({ movies, total });
};

export const addMovie = async (req, res) => {
  const movie = await Movie.create(req.body);
  res.json(movie);
};

export const deleteMovie = async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.json({ message: "Movie deleted" });
};
