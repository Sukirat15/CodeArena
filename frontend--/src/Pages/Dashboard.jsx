
import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const [problems, setProblems] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
 useEffect(() => {
  async function fetchProblems() {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:3000/api/problems"
      );
      console.log("API RESPONSE:", response.data);
      setProblems(response.data);
    } catch (error) {
      console.log("Error fetching problems:", error);

      setError("Failed to fetch problems.");
    } finally {
      setLoading(false);
    }
  }

  fetchProblems();
}, []);

 
return (
  <div className="dashboard">

    <h1 className="dashboard-title">
      Welcome back, Developer!
    </h1>

    <p className="dashboard-subtitle">
      Track your coding journey with CodeArena.
    </p>

    <h2>Your Coding Progress</h2>

    <div className="stats-container">

      <div className="stat-card">
        <h3>Total Problems</h3>
        <p>{problems.length}</p>
      </div>

      <div className="stat-card">
        <h3>Problems Solved</h3>
        <p>5</p>
      </div>

      <div className="stat-card">
        <h3>Problems Attempted</h3>
        <p>3</p>
      </div>

    </div>

    <h2 className="problems-heading">
      Available Problems
    </h2>

    {loading ? (
      <p>Loading problems...</p>
    ) : error ? (
      <p>{error}</p>
    ) : problems.length === 0 ? (
      <p>No problems available.</p>
    ) : (
      problems.map((problem) => (
        <div className="problem-card" key={problem.id}>
          <h3>{problem.title}</h3>
         <span className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}>
  {problem.difficulty}
</span>
        </div>
      ))
    )}

  </div>
);


}



export default Dashboard;
