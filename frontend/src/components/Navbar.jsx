import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { role, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">🎬 Movie Booking</Link>

      <div>
        {!role ? (
          <>
            <Link className="btn btn-outline-light me-2" to="/login">Login</Link>
            <Link className="btn btn-warning" to="/register">Register</Link>
          </>
        ) : (
          <>
            {role === "admin" && (
              <Link className="btn btn-primary me-2" to="/admin">Admin</Link>
            )}
            <button className="btn btn-danger" onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
