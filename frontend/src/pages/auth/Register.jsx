// src/pages/auth/Signup.jsx
import { useState } from "react";
import { signup } from "../../api/auth";
import { useNavigate } from "react-router-dom";
import { store } from "../../store/store";
import { useSelector } from "react-redux";
import "./Auth.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("passenger"); // default role
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await signup(email, password, role); // pass role also
      setMessage(
        "Signup successful! A verification email has been sent to your account."
      );
      setEmail("");
      setPassword("");
      setRole("passenger"); // reset to default
      // Optional: redirect to login after a delay
      // setTimeout(() => navigate("/login"), 4000);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Role Selection */}
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="passenger">Passenger</option>
            <option value="organizer">Organizer</option>
          </select>

          <button type="submit">Sign Up</button>
        </form>
        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}
        <p className="redirect-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
}
