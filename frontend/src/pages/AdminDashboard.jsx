import { useEffect, useState } from "react";
import api from "../api/axiosInstance";

const AdminDashboard = () => {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({
    title: "", genre: "", poster: "", description: "", rating: "", year: ""
  });

  const load = async () => {
    const res = await api.get("/movies");
    setMovies(res.data.movies);
  };

  useEffect(() => {
    load();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addMovie = async (e) => {
    e.preventDefault();
    await api.post("/movies", form);
    load();
  };

  const remove = async (id) => {
    await api.delete(`/movies/${id}`);
    load();
  };

  return (
    <div className="container mt-3">
      <h3>Admin Dashboard</h3>

      <form onSubmit={addMovie} className="row g-2 my-3">
        <input name="title" className="form-control" placeholder="Title" onChange={change} />
        <input name="genre" className="form-control" placeholder="Genre" onChange={change} />
        <input name="poster" className="form-control" placeholder="Poster URL" onChange={change} />
        <input name="year" className="form-control" placeholder="Year" onChange={change} />
        <input name="rating" className="form-control" placeholder="Rating" onChange={change} />
        <textarea name="description" className="form-control" placeholder="Description" onChange={change}></textarea>

        <button className="btn btn-primary">Add Movie</button>
      </form>

      <table className="table">
        <thead><tr><th>Title</th><th>Actions</th></tr></thead>
        <tbody>
          {movies.map((m) => (
            <tr key={m._id}>
              <td>{m.title}</td>
              <td>
                <button className="btn btn-danger" onClick={() => remove(m._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
