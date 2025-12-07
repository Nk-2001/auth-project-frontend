import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  useEffect(() => {
    if (!localStorage.getItem("token")) navigate("/login");
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    navigate("/login");
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        <h1>Welcome, {name}</h1>
        <button className="btn-logout" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}
