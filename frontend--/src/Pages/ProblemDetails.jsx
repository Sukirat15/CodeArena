
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ProblemDetails.css";
import CodeEditor from "../Components/CodeEditor";

function ProblemDetails() {

  const { id } = useParams();

  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchProblem() {

      try {

        setLoading(true);
        setError("");

        const response = await axios.get(
          `http://localhost:3000/api/problems/${id}`
        );

        setProblem(response.data);

      } catch (error) {

        console.log("Error:", error);
        setError("Failed to fetch problem.");

      } finally {

        setLoading(false);

      }
    }

    fetchProblem();

  }, [id]);

  if (loading) {
    return <h2>Loading problem...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!problem) {
    return <h2>Problem not found.</h2>;
  }

  return (

    <div className="problem-details-page">

      <div className="problem-details-container">

        <div className="problem-description-panel">

          <div className="problem-title-section">

            <h1>{problem.title}</h1>

            <span className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}>
              {problem.difficulty}
            </span>

          </div>

          <h2>Problem Description</h2>

          <p className="problem-description">
            {problem.description}
          </p>

          <h2>Constraints</h2>

          <p className="problem-constraints">
            {problem.constraints || "No constraints available."}
          </p>
           
           <CodeEditor />
        </div>

      </div>

    </div>

  );

}

export default ProblemDetails;
