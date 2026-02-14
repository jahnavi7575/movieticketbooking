import { useState, useContext } from "react";
import api from "../api/axiosInstance";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const nav = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ email: "", password: "" });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const res = await api.post("/auth/login", form);
    login(res.data.token, res.data.role);

    if (res.data.role === "admin") nav("/admin");
    else nav("/");
  };

  return (
    <div className="container mt-4 col-4">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <input className="form-control my-2" name="email" placeholder="Email" onChange={change} />
        <input className="form-control my-2" name="password" type="password" placeholder="Password" onChange={change} />

        <button className="btn btn-dark w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;
