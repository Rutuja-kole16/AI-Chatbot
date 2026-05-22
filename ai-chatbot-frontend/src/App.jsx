import { useState } from "react";
import "./App.css";

function App() {

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!prompt) return;

    setLoading(true);

    try {

      const res = await fetch(
        `https://ai-chatbot-fzwm.onrender.com/chat?prompt=${prompt}`,
        {
          method: "POST"
        }
      );

      const data = await res.json();

      setResponse(data.response);

    } catch (error) {

      setResponse("Something went wrong.");

    }

    setLoading(false);
  };

  return (

    <div className="app">

      <div className="chat-container">

        <h1>AI Assistant</h1>

        <p className="subtitle">
          Powered by FastAPI + Gemini
        </p>

        <textarea
          placeholder="Ask anything..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <button onClick={sendMessage}>
          {loading ? "Thinking..." : "Send"}
        </button>

        <div className="response-box">

          <h3>Response</h3>

          <p>{response}</p>

        </div>

      </div>

    </div>

  );
}

export default App;