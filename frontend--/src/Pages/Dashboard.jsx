
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Dashboard.css";


function Dashboard() {

  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchProblems() {

      try {
        setLoading(true);

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/problems`
        );

        setProblems(response.data);

      } catch (error) {

        console.log("Error:", error);
        setError("Failed to fetch problems.");

      } finally {

        setLoading(false);

      }
    }

    fetchProblems();

  }, []);

  return (
    <div className="dashboard">

      {/* Welcome section */}
      <div className="dashboard-header">

        <div>
          <p className="dashboard-tag">CODEARENA / DASHBOARD</p>

          <h1>
            Welcome back, <span>Developer!</span>
          </h1>

          <p className="dashboard-subtitle">
            Keep learning, keep solving, and get placement ready.
          </p>
        </div>

        <div className="dashboard-icon">
          {"</>"}
        </div>

      </div>

      {/* Statistics */}
      <h2 className="section-heading">Your Coding Progress</h2>

      <div className="stats-container">

        <div className="stat-card">
          <div className="stat-icon blue">▤</div>
          <p>Total Problems</p>
          <h2>{problems.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <p>Problems Solved</p>
          <h2>5</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">⌁</div>
          <p>Problems Attempted</p>
          <h2>3</h2>
        </div>

      </div>

      {/* Available problems */}
      <div className="available-header">

        <div>
          <h2 className="section-heading">Available Problems</h2>
          <p>Continue practising and improve your skills.</p>
        </div>

        <Link to="/problems" className="view-all-btn">
          View All Problems →
        </Link>

      </div>

      <div className="dashboard-problems">

        {loading ? (

          <p>Loading problems...</p>

        ) : error ? (

          <p>{error}</p>

        ) : problems.length === 0 ? (

          <p>No problems available.</p>

        ) : (

          problems.slice(0, 5).map((problem) => (
            <Link
              to={`/problems/${problem.id}`}
              className="dashboard-problem-card"
              key={problem.id}
            >
              <div className="dashboard-problem-info">
                <div className="dashboard-problem-number">{problem.id}</div>
                <h3>{problem.title}</h3>
              </div>

              <span className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}>
                {problem.difficulty}
              </span>
            </Link>
          ))

        )}

      </div>

    </div>
  );
}

export default Dashboard;
