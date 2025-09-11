import { useState } from "react";
import { signup } from "../../api/auth";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("passenger");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // new state
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true); // show loading
    try {
      await signup(email, password, role);
      setMessage(
        "Signup successful! A verification email has been sent to your account."
      );
      setEmail("");
      setPassword("");
      setRole("passenger");
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false); // hide loading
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

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="passenger">Passenger</option>
            <option value="organizer">Organizer</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "Please wait..." : "Sign Up"}
          </button>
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
