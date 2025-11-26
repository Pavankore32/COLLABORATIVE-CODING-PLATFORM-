import { useState } from "react";

export default function ChatPanel({ code }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    const resp = await fetch("http://localhost:3001/api/ai/completion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, cursorLine: 0 })
    });
    const { suggestion } = await resp.json();
    setMessages((m) => [...m, { role: "user", text: input }, { role: "ai", text: suggestion }]);
    setInput("");
  };

  return (
    <div style={{ borderLeft: "1px solid #ccc", padding: "10px", height: "100%" }}>
      <h3>AI Copilot Chat</h3>
      <div style={{ maxHeight: "70%", overflowY: "auto", marginBottom: 10 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ color: m.role === "ai" ? "green" : "blue", marginBottom: 6 }}>
            <b>{m.role}:</b> <pre style={{ display: "inline" }}>{m.text}</pre>
          </div>
        ))}
      </div>
      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI..."
          style={{ width: "75%" }}
        />
        <button onClick={sendMessage} style={{ marginLeft: 8 }}>Send</button>
      </div>
    </div>
  );
}
