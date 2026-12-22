
import "dotenv/config";
import axios from "axios";

const API_URL = "https://api.onlinecompiler.io/api/judge0";

async function executeCode(sourceCode, languageId, stdin) {

    const response = await axios.post(
        `${API_URL}/submissions?base64_encoded=false&wait=true`,

        {
            source_code: sourceCode,
            language_id: languageId,
            stdin: stdin,
            cpu_time_limit: 5
        },

        {
            headers: {
                "X-Auth-Token": process.env.ONLINECOMPILER_API_KEY,
                "Content-Type": "application/json"
            },
            timeout: 40000
        }
    );

    return response.data;
}

export default executeCode;
