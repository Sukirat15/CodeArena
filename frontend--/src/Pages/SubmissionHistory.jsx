
import { useEffect, useState } from "react";
import axios from "axios";

function SubmissionHistory() {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [expandedId, setExpandedId] = useState(null);

    useEffect(() => {
        async function fetchSubmissions() {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/api/submissions`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setSubmissions(response.data.submissions);

            } catch (error) {
                console.log("History error:", error);
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch submission history."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchSubmissions();
    }, []);

    if (loading) {
        return <h2>Loading submission history...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }
    const totalSubmissions = submissions.length;

const acceptedSubmissions = submissions.filter(
    (submission) => submission.status === "Accepted"
).length;
    return (
        <div className="history-page">
            <h1>Submission History</h1>
            <p>Track your previous coding submissions.</p>
             
<div className="history-stats">

    <div className="history-stat-card">
        <p>Total Submissions</p>
        <h2>{totalSubmissions}</h2>
    </div>

    <div className="history-stat-card">
        <p>Accepted Submissions</p>
        <h2>{acceptedSubmissions}</h2>
    </div>

</div>

            {submissions.length === 0 ? (
                <p>No submissions found. Start solving problems!</p>
            ) : (
                <div className="history-table-container">
                    <table className="history-table">
                        <thead>
                            <tr>
                                <th>Submission ID</th>
                                <th>Problem</th>
                                <th>Language</th>
                                <th>Verdict</th>
                            </tr>
                        </thead>

                        
<tbody>
    {submissions.map((submission) => (
        <>
            <tr
                key={submission.id}
                onClick={() =>
                    setExpandedId(
                        expandedId === submission.id
                            ? null
                            : submission.id
                    )
                }
                className="submission-row"
            >
                <td>
                    <span className="submission-id">
                        #{submission.id}
                    </span>
                </td>

                <td>{submission.problems?.title ||
                    `Problem ${submission.problem_id}`}</td>

                <td>{submission.language.toUpperCase()}</td>

                <td>
                    <span className={`verdict-badge ${
                        submission.status === "Accepted"
                            ? "verdict-accepted"
                            : submission.status === "QUEUED"
                            ? "verdict-queued"
                            : "verdict-failed"
                    }`}>
                        {submission.status}
                    </span>
                </td>
            </tr>

            {expandedId === submission.id && (
                <tr key={`code-${submission.id}`}>
                    <td colSpan="4">
                        <div className="source-code-section">
                            <div className="source-code-header">
                                <h3>Submitted Source Code</h3>
                                <span>
                                    {submission.language.toUpperCase()}
                                </span>
                            </div>

                            <pre>
                                <code>{submission.source_code}</code>
                            </pre>
                        </div>
                    </td>
                </tr>
            )}
        </>
    ))}
</tbody>

                    </table>
                </div>
            )}
        </div>
    );
}

export default SubmissionHistory;
