import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axiosInstance";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    api.get(`/movies?page=1`)
      .then(res => {
        const found = res.data.movies.find(m => m._id === id);
        setMovie(found);
      });
  }, []);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="container mt-4">
      <h2>{movie.title}</h2>
      <img src={movie.poster} width="300" />

      <p className="mt-3">{movie.description}</p>

      <Link className="btn btn-dark" to={`/book/${movie._id}`}>
        Book Tickets
      </Link>
    </div>
  );
};

export default MovieDetails;
