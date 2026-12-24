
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
          `${import.meta.env.VITE_API_URL}/api/problems/${id}`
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

  // Copy sample input/output
  const copyToClipboard = async (text) => {

    try {

      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");

    } catch (error) {

      console.log("Copy failed:", error);
      alert("Unable to copy text.");

    }

  };

  if (loading) {
    return <h2>Loading problem...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!problem) {
    return <h2>Problem not found.</h2>;
  }

  // Get sample test cases from API
  const sampleTestCases = problem.problem_test_cases || [];

  return (

    <div className="problem-details-page">

      <div className="problem-details-container">

        <div className="problem-description-panel">

          {/* Problem Title */}

          <div className="problem-title-section">

            <h1>{problem.title}</h1>

            <span className={`difficulty-badge ${problem.difficulty.toLowerCase()}`}>
              {problem.difficulty}
            </span>

          </div>

          {/* Problem Description */}

          <h2>Problem Description</h2>

          <p className="problem-description">
            {problem.description}
          </p>

          {/* Constraints */}

          <h2>Constraints</h2>

          <p className="problem-constraints">
            {problem.constraints || "No constraints available."}
          </p>

          {/* SAMPLE TEST CASES */}

          <div className="sample-testcases-section">

            <div className="examples-heading">

              <h2>Examples</h2>

              <span>
                {sampleTestCases.length} Examples
              </span>

            </div>

            {sampleTestCases.length === 0 ? (

              <p className="no-samples">
                No sample test cases available.
              </p>

            ) : (

              sampleTestCases.map((testCase, index) => (

                <div
                  className="example-card"
                  key={testCase.id}
                >

                  <h3>Example {index + 1}</h3>

                  <div className="example-content">

                    {/* INPUT */}

                    <div className="example-code-section">

                      <div className="example-label">

                        <span>Input</span>

                        <button
                          onClick={() => copyToClipboard(testCase.input)}
                        >
                          <span>Copy</span>
                        </button>

                      </div>

                      <pre>{testCase.input}</pre>

                    </div>

                    {/* OUTPUT */}

                    <div className="example-code-section">

                      <div className="example-label">

                        <span>Output</span>

                        <button
                          onClick={() => copyToClipboard(testCase.expected_output)}
                        >
                          <span>Copy</span>
                        </button>

                      </div>

                      <pre>{testCase.expected_output}</pre>

                    </div>

                  </div>

                </div>

              ))

            )}

          </div>

          {/* CODE EDITOR */}

          <CodeEditor />

        </div>

      </div>

    </div>

  );

}

export default ProblemDetails;
