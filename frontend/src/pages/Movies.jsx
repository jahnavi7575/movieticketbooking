import { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import MovieCard from "../components/MovieCard";

const Movies = () => {
  const [movies, setMovies] = useState([]);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const load = async () => {
    const res = await api.get(`/movies?page=${page}&search=${search}`);
    setMovies(res.data.movies);
  };

  useEffect(() => {
    load();
  }, [page, search]);

  return (
    <div className="container mt-3">
      <h3>Now Showing</h3>

      <input
        className="form-control my-3"
        placeholder="Search movies..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {movies.map((m) => (
          <div className="col-3 mb-3" key={m._id}>
            <MovieCard movie={m} />
          </div>
        ))}
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-secondary" disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <button className="btn btn-dark" onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
};

export default Movies;
