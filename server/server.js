


// server/server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import fs from "fs";
import http from "http";
import { WebSocketServer } from "ws";
import dotenv from "dotenv";
import { sendEmail } from "./email.js";

dotenv.config();

const PORT = Number(process.env.PORT || 4000);
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Load resume JSON
const resume = JSON.parse(
  fs.readFileSync(new URL("./resume.json", import.meta.url), "utf8")
);

// ---------- REST endpoints ----------

// Health check
app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "mcp-cv-email-server", resumeName: resume.name });
});

// Return resume JSON
app.get("/resume", (_req, res) => {
  res.json(resume);
});

// Simple chat endpoint
app.post("/chat", (req, res) => {
  const question = String(req.body?.question ?? "").trim();
  if (!question) return res.status(400).json({ error: "question required" });

  const answer = answerResumeQuestion(question, resume);
  return res.json({ question, answer });
});

// Send Email Endpoint
app.post("/send-email", async (req, res) => {
  console.log("📥 Received email request:", req.body);

  const { to, subject, body } = req.body ?? {};
  if (!to || !subject || !body) {
    console.error("❌ Missing fields:", { to, subject, body });
    return res.status(400).json({ error: "to, subject and body are required" });
  }

  try {
    const result = await sendEmail({ to, subject, body });
    console.log("✅ Email sent successfully");
    res.json({ ok: true, result });
  } catch (err) {
    console.error("❌ sendEmail error:", err);
    res.status(500).json({ ok: false, error: String(err?.message ?? err) });
  }
});

// ---------- HTTP + WebSocket server ----------

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: "/ws" });

wss.on("connection", (ws, req) => {
  console.log("WS client connected:", req.socket.remoteAddress);

  ws.on("message", async (raw) => {
    let msg;
    try {
      msg = JSON.parse(String(raw));
    } catch {
      ws.send(JSON.stringify({ type: "error", message: "invalid JSON" }));
      return;
    }

    try {
      if (msg.type === "ask") {
        const answer = answerResumeQuestion(String(msg.question || ""), resume);
        ws.send(JSON.stringify({ type: "answer", question: msg.question, answer }));
      } else if (msg.type === "send-email") {
        const { to, subject, body } = msg;
        if (!to || !subject || !body) {
          ws.send(JSON.stringify({ type: "email-status", ok: false, error: "to, subject, body required" }));
          return;
        }
        try {
          const result = await sendEmail({ to, subject, body });
          ws.send(JSON.stringify({ type: "email-status", ok: true, result }));
        } catch (err) {
          ws.send(JSON.stringify({ type: "email-status", ok: false, error: String(err?.message ?? err) }));
        }
      } else {
        ws.send(JSON.stringify({ type: "error", message: "unknown type" }));
      }
    } catch (err) {
      console.error("ws handler error:", err);
      ws.send(JSON.stringify({ type: "error", message: "server error" }));
    }
  });

  ws.on("close", () => {
    console.log("WS client disconnected");
  });
});

server.listen(PORT, () => {
  console.log(`✅ MCP server (REST+WS) listening on http://localhost:${PORT}`);
  console.log(`  - REST: GET /health  GET /resume  POST /chat  POST /send-email`);
  console.log(`  - WS:  ws://localhost:${PORT}/ws  (messages JSON)`);
});

// ---------- Simple resume Q&A ----------
function answerResumeQuestion(question, resumeData) {
  const q = question.toLowerCase();

  if (q.includes("last position") || q.includes("last job") || q.includes("most recent")) {
    const latest = resumeData.experience?.[0];
    if (latest) return `Your last position was ${latest.role} at ${latest.company}.`;
    return "No experience entries found.";
  }

  if (q.includes("roles") || q.includes("work history") || q.includes("experience")) {
    if (!resumeData.experience || resumeData.experience.length === 0) return "No experience entries found.";
    return resumeData.experience
      .map(e => `${e.role} at ${e.company} (${e.start ?? "?"} – ${e.end ?? "present"})`)
      .join("; ");
  }

  if (q.includes("skill") || q.includes("skills") || q.includes("technologies") || q.includes("tech")) {
    if (resumeData.skills && resumeData.skills.length) return `Key skills: ${resumeData.skills.join(", ")}`;
    return "No skills listed in resume data.";
  }

  if (q.includes("email") || q.includes("contact")) {
    return resumeData.email ? `Contact email: ${resumeData.email}` : "No contact email listed.";
  }

  for (const e of resumeData.experience ?? []) {
    if (q.includes(e.company.toLowerCase())) {
      return `${e.role} at ${e.company} (${e.start ?? "?"} – ${e.end ?? "present"}). ${e.description ?? ""}`;
    }
  }

  if (q.includes("summary") || q.includes("about")) {
    return resumeData.summary ?? "No summary provided.";
  }

  return resumeData.summary
    ? `I couldn't find a precise answer. Summary: ${resumeData.summary}`
    : "I couldn't find an answer for that question. Try asking about 'last position', 'skills', or 'experience'.";
}
