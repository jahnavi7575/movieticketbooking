import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => (
  <div className="card shadow-sm">
    <img src={movie.poster} className="card-img-top" alt="" />

    <div className="card-body">
      <h5>{movie.title}</h5>
      <p className="text-muted">{movie.genre}</p>

      <Link className="btn btn-dark btn-sm" to={`/movies/${movie._id}`}>
        View Details
      </Link>
    </div>
  </div>
);

export default MovieCard;
