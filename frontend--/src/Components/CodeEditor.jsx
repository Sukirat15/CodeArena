
import { useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import axios from "axios";
import "./CodeEditor.css";

const languages = {
    c: {
        name: "C",
        id: 103,
        monaco: "c",
        template: `#include <stdio.h>

int main() {
    printf("Hello World");
    return 0;
}`
    },

    cpp: {
        name: "C++",
        id: 105,
        monaco: "cpp",
        template: `#include <bits/stdc++.h>
using namespace std;

int main() {
    return 0;
}`
    },

    java: {
        name: "Java",
        id: 91,
        monaco: "java",
        template: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`
    },

    python: {
        name: "Python",
        id: 113,
        monaco: "python",
        template: `def main():
    print("Hello World")

if __name__ == "__main__":
    main()`
    },

    javascript: {
        name: "JavaScript",
        id: 102,
        monaco: "javascript",
        template: `function main() {
    console.log("Hello World");
}

main();`
    },

    go: {
        name: "Go",
        id: 107,
        monaco: "go",
        template: `package main

import "fmt"

func main() {
    fmt.Println("Hello World")
}`
    },

    rust: {
        name: "Rust",
        id: 108,
        monaco: "rust",
        template: `fn main() {
    println!("Hello World");
}`
    },

    php: {
        name: "PHP",
        id: 98,
        monaco: "php",
        template: `<?php
echo "Hello World";
?>`
    },

    csharp: {
        name: "C#",
        id: 51,
        monaco: "csharp",
        template: `using System;

class Program {
    static void Main() {
        Console.WriteLine("Hello World");
    }
}`
    }
};

function CodeEditor() {

    // Get problem ID from URL
    const { id } = useParams();

    // Existing states
    const [language, setLanguage] = useState("cpp");
    const [code, setCode] = useState(languages.cpp.template);
    const [stdin, setStdin] = useState("");
    const [output, setOutput] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
    const [executionTime, setExecutionTime] = useState(null);
    const [memory, setMemory] = useState(null);

    // New submission states
    const [submitting, setSubmitting] = useState(false);
    const [submissionResult, setSubmissionResult] = useState(null);
    const [submitError, setSubmitError] = useState("");

    // Change programming language
    function handleLanguageChange(event) {

        const selectedLanguage = event.target.value;

        setLanguage(selectedLanguage);
        setCode(languages[selectedLanguage].template);

        setOutput("");
        setStatus("");
        setExecutionTime(null);
        setMemory(null);

        setSubmissionResult(null);
        setSubmitError("");
    }

    // Run code with custom input
    async function handleRun() {

        try {

            setLoading(true);
            setOutput("Executing your code...");
            setStatus("");
            setExecutionTime(null);
            setMemory(null);

            const token = localStorage.getItem("token");

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/run`,
                {
                    sourceCode: code,
                    language: language,
                    stdin: stdin
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = response.data;

            setStatus(result.status || "Completed");
            setExecutionTime(result.executionTime);
            setMemory(result.memory);

            if (result.compileOutput) {
                setOutput(result.compileOutput);
            } else if (result.error) {
                setOutput(result.error);
            } else {
                setOutput(
                    result.output || "Program executed successfully. No output."
                );
            }

        } catch (error) {

            console.log("Execution error:", error);

            setStatus("Execution Failed");

            setOutput(
                error.response?.data?.message ||
                "Unable to execute code. Please try again."
            );

        } finally {

            setLoading(false);

        }
    }

    // Submit solution against database test cases
    async function handleSubmit() {

        try {

            setSubmitting(true);
            setSubmissionResult(null);
            setSubmitError("");

            const token = localStorage.getItem("token");

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/submit`,
                {
                    problemId: Number(id),
                    language: language,
                    sourceCode: code
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSubmissionResult(response.data);

        } catch (error) {

            console.log("Submission error:", error);

            setSubmitError(
                error.response?.data?.message ||
                "Unable to submit solution. Please try again."
            );

        } finally {

            setSubmitting(false);

        }
    }

    return (

        <div className="code-editor-container">

            <div className="editor-header">

                <div className="editor-heading">

                    <span className="editor-icon">{"</>"}</span>

                    <div>
                        <h3>Code Editor</h3>
                        <p>Write your solution here</p>
                    </div>

                </div>

                <select
                    className="language-select"
                    value={language}
                    onChange={handleLanguageChange}
                >

                    {Object.keys(languages).map((key) => (

                        <option key={key} value={key}>
                            {languages[key].name}
                        </option>

                    ))}

                </select>

            </div>

            <div className="monaco-wrapper">

                <Editor
                    height="450px"
                    language={languages[language].monaco}
                    theme="vs-dark"
                    value={code}
                    onChange={(newCode) => setCode(newCode || "")}
                    options={{
                        fontSize: 15,
                        minimap: { enabled: false },
                        automaticLayout: true,
                        padding: { top: 18 },
                        scrollBeyondLastLine: false,
                        lineNumbers: "on",
                        tabSize: 4
                    }}
                />

            </div>

            <div className="custom-input-container">

                <h3>Custom Input (stdin)</h3>

                <textarea
                    className="custom-input"
                    placeholder="Enter input for your program..."
                    value={stdin}
                    onChange={(event) => setStdin(event.target.value)}
                    rows={4}
                />

            </div>

            <div className="editor-actions">

                <button
                    className="run-btn"
                    onClick={handleRun}
                    disabled={loading || submitting}
                >
                    {loading ? "Executing..." : "▶ Run Code"}
                </button>

                <button
                    className="submit-btn"
                    onClick={handleSubmit}
                    disabled={submitting || loading}
                >
                    {submitting ? "Submitting..." : "Submit Solution"}
                </button>

            </div>

            <div className="output-container">

                <div className="output-header">

                    <h3>Execution Result</h3>

                    {status && (

                        <span className={`execution-status ${status.toLowerCase().replace(/\s+/g, "-")}`}>
                            {status}
                        </span>

                    )}

                </div>

                {status && (

                    <div className="execution-metrics">

                        <span>
                            Time: {executionTime !== null
                                ? `${executionTime} sec`
                                : "N/A"}
                        </span>

                        <span>
                            Memory: {memory !== null
                                ? `${memory} KB`
                                : "N/A"}
                        </span>

                    </div>

                )}

                <pre className="output-box">
                    {output || "Your program output will appear here."}
                </pre>

            </div>

            {/* Submission result */}

            {submitting && (

                <div className="submission-result">
                    <h3>Judging your solution...</h3>
                    <p>Running test cases. Please wait.</p>
                </div>

            )}

            {submitError && (

                <div className="submission-result">
                    <h3>Submission Failed</h3>
                    <p>{submitError}</p>
                </div>

            )}

            {submissionResult && (

                <div className="submission-result">

                    <h3>Submission Result</h3>

                    <h2 className={
                        submissionResult.verdict === "Accepted"
                            ? "accepted"
                            : "wrong-answer"
                    }>
                        {submissionResult.verdict}
                    </h2>

                    <p>
                        Test Cases Passed: {submissionResult.passed}
                        {" / "}
                        {submissionResult.total}
                    </p>

                </div>

            )}

        </div>

    );
}

export default CodeEditor;
