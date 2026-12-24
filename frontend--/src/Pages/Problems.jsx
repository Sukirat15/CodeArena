
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Problems.css";

function Problems() {

  const [problems, setProblems] = useState([]);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all problems from backend
  useEffect(() => {

    async function fetchProblems() {

      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/problems`
        );
        console.log("AXIOS RESPONSE:", response.data);
console.log("AXIOS IS ARRAY:", Array.isArray(response.data));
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

  // Search and difficulty filtering
  const filteredProblems = problems.filter((problem) => {

    const matchesSearch = problem.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDifficulty =
      difficulty === "All" ||
      problem.difficulty.toLowerCase() === difficulty.toLowerCase();

    return matchesSearch && matchesDifficulty;

  });

  return (

    <div className="problems-page">

      {/* Page heading */}
      <div className="problems-header">

        <div>
          <h1>
            Practice <span>Problems</span>
          </h1>

          <p>
            Improve your problem-solving skills with CodeArena.
          </p>
        </div>

        <div className="code-illustration">
          {"</>"}
        </div>

      </div>

      {/* Search and difficulty filters */}
      <div className="problems-toolbar">

        <input
          className="problems-search"
          type="text"
          placeholder="Search problems by title..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="difficulty-filters">

          {["All", "Easy", "Medium", "Hard"].map((level) => (

            <button
              key={level}
              className={`filter-btn ${
                difficulty === level ? "active" : ""
              }`}
              onClick={() => setDifficulty(level)}
            >
              {level}
            </button>

          ))}

        </div>

      </div>

      {/* Problems list */}
      <div className="problems-list">

        {loading ? (

          <p>Loading problems...</p>

        ) : error ? (

          <p>{error}</p>

        ) : filteredProblems.length === 0 ? (

          <p>No problems found.</p>

        ) : (

          filteredProblems.map((problem) => (

            <Link
              to={`/problems/${problem.id}`}
              className="problem-card"
              key={problem.id}
            >

              <div className="problem-number">
                {problem.id}
              </div>

              <div className="problem-info">

                <h3>{problem.title}</h3>

                <p>
                  Practice this problem and improve your coding skills.
                </p>

              </div>

              <span
                className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}
              >
                {problem.difficulty}
              </span>

              <span className="problem-arrow">
                →
              </span>

            </Link>

          ))

        )}

      </div>

      {/* Problem count */}
      {!loading && !error && (

        <p className="problem-count">
          Showing {filteredProblems.length} of {problems.length} problems
        </p>

      )}

    </div>

  );

}

export default Problems;
