
import Navbar from "./Components/Navbar";
import Dashboard from "./Pages/Dashboard";
import { useState } from "react";
import axios from "axios";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Problems from "./Pages/Problems";
import ProblemDetails from "./Pages/ProblemDetails";
import SubmissionHistory from "./Pages/SubmissionHistory";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("token"))
  );

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setMessage("Please wait...");

      let response;

      if (isLogin) {
        response = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/auth/login`,
          {
            email: email,
            password: password
          }
        );

        const token = response.data.token;

        localStorage.setItem("token", token);

        setMessage("Login successful!");
        setIsAuthenticated(true);

        console.log("Logged-in user:", response.data.user);

      } else {
        response = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/auth/register`,
          {
            username: username,
            email: email,
            password: password
          }
        );

        setMessage("Registration successful! You can now login.");

        setIsLogin(true);
      }

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong."
      );
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");

    setIsAuthenticated(false);

    setIsLogin(true);

    setMessage("");
  }
  
  return (
    <div>
      <Navbar
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      />

      {isAuthenticated ? (
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/problems/:id" element={<ProblemDetails />} />
          <Route path="*" element={<Navigate to="/" />} />
          <Route path="/submissions" element={<SubmissionHistory />} />
        </Routes>
      ) : (
        <div className="auth-page">
          <div className="auth-card">

            <div className="auth-logo">
              <h1>CodeArena</h1>
              <p>Practice. Improve. Get placement ready.</p>
            </div>

            <h2>
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h2>

            <p className="auth-subtitle">
              {isLogin
                ? "Login to continue your coding journey."
                : "Join CodeArena and start practising."}
            </p>

            <form onSubmit={handleSubmit}>

              {!isLogin && (
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button className="auth-submit" type="submit">
                {isLogin ? "Login to CodeArena" : "Create Account"}
              </button>

            </form>

            <p>{message}</p>

            <p className="auth-switch">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setMessage("");
                }}
              >
                {isLogin ? "Register" : "Login"}
              </button>
            </p>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
