// src/pages/auth/Login.jsx
import { useState } from "react";
import { login } from "../../api/auth";
import { useNavigate } from "react-router-dom";
import { store } from "../../store/store";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);

      // Get logged-in user from Redux
      const user = store.getState().auth.user;
      console.log("Logged in user:", user);

      if (!user) {
        setError("Login failed: no user data");
        return;
      }

      // Role-based redirection
      if (user.role === "passenger") {
        navigate("/dashboard", { replace: true });
      } else if (user.role === "organizer") {
        navigate("/organiser/dashboard", { replace: true });
      } else {
        navigate("/unauthorized", { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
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
          <button type="submit">Login</button>
        </form>
        {error && <p className="error-msg">{error}</p>}
        <p className="redirect-text">
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}
