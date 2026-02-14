import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Movies from "./pages/Movies";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import MovieDetails from "./pages/MovieDetails";
import BookTicket from "./pages/BookTicket";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Movies />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/movies/:id" element={<MovieDetails />} />

        <Route
          path="/book/:id"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <BookTicket />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<h3>404 Not Found</h3>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
