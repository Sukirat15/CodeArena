
import { useState } from "react";
import Editor from "@monaco-editor/react";
import "./CodeEditor.css";

function CodeEditor() {

  const [language, setLanguage] = useState("cpp");

  const [code, setCode] = useState(
    "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    return 0;\n}"
  );

  function handleLanguageChange(event) {

    const selectedLanguage = event.target.value;

    setLanguage(selectedLanguage);

    if (selectedLanguage === "cpp") {
      setCode(
        "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    return 0;\n}"
      );
    } else {
      setCode(
        "def main():\n    pass\n\nif __name__ == '__main__':\n    main()"
      );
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
          <option value="cpp">C++</option>
          <option value="python">Python</option>
        </select>

      </div>

      <div className="monaco-wrapper">

        <Editor
          height="450px"
          language={language === "cpp" ? "cpp" : "python"}
          theme="vs-dark"
          value={code}
          onChange={(newCode) => setCode(newCode || "")}
          options={{
            fontSize: 15,
            minimap: { enabled: false },
            automaticLayout: true,
            padding: { top: 18 },
            scrollBeyondLastLine: false,
            roundedSelection: true,
            cursorBlinking: "smooth",
            lineNumbers: "on",
            tabSize: 4
          }}
        />

      </div>
       <div className="editor-actions">

  <button
    className="run-btn"
    onClick={() => alert("Run functionality coming soon!")}
  >
    ▶ Run Code
  </button>

  <button
    className="submit-btn"
    onClick={() => alert("Submit functionality coming soon!")}
  >
    Submit Solution
  </button>

</div>
      <div className="editor-footer">
        <span>● Ready to code</span>
        <span>{language === "cpp" ? "C++" : "Python"} · UTF-8</span>
      </div>

    </div>

  );

}

export default CodeEditor;
