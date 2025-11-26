import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

function extractContext(code, cursorLine, maxBefore = 80, maxAfter = 20) {
  const lines = code.split("\n");
  const start = Math.max(0, cursorLine - maxBefore);
  const end = Math.min(lines.length, cursorLine + maxAfter);
  return lines.slice(start, end).join("\n");
}

app.post("/api/ai/completion", async (req, res) => {
  try {
    const { code = "", cursorLine = 0, filename = "file.js" } = req.body;
    const ctx = extractContext(code, cursorLine);
    const prompt = `File: ${filename}\n\n${ctx}\n\nCursor at line ${cursorLine}. Suggest a short code completion (only the code).`;

    const openaiResp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful coding assistant. Return ONLY the code snippet." },
          { role: "user", content: prompt }
        ],
        max_tokens: 200,
        temperature: 0.2
      })
    });

    const data = await openaiResp.json();
    const suggestion = data?.choices?.[0]?.message?.content ?? "";
    res.json({ suggestion });
  } catch (err) {
    console.error("AI error:", err);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(3001, () => console.log("✅ AI server running at http://localhost:3001"));
