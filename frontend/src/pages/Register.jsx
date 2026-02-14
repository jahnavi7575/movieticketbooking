import { useState, useContext } from "react";
import api from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "customer"
  });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/auth/register", form);
    nav("/login");
  };

  return (
    <div className="container mt-4 col-4">
      <h3>Register</h3>
      <form onSubmit={submit}>
        <input className="form-control my-2" name="name" placeholder="Full Name" onChange={change} />
        <input className="form-control my-2" name="email" type="email" placeholder="Email" onChange={change} />
        <input className="form-control my-2" name="password" type="password" placeholder="Password" onChange={change} />

        <select className="form-select my-2" name="role" onChange={change}>
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>

        <button className="btn btn-dark w-100">Register</button>
      </form>
    </div>
  );
};

export default Register;
