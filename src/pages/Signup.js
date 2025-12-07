import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("https://mern-auth-4lri.onrender.com/api/auth/signup", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Create Account</h2>
        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input name="name" value={form.name} onChange={handleChange} type="text" placeholder="Full Name" required />
          <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email Address" required />
          <input name="password" value={form.password} onChange={handleChange} type="password" placeholder="Password" required />
          <button type="submit">Signup</button>
        </form>

        <p className="switch-text">Already have an account? <a href="/login">Login</a></p>
      </div>
    </div>
  );
}
