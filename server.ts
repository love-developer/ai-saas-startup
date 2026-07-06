import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);
  const HOST = process.env.HOST || "0.0.0.0";
  const appRoot = process.cwd();

  const listenOnPort = (port: number): Promise<number> => {
    return new Promise((resolve, reject) => {
      const server = app.listen(port, HOST, () => resolve(port));
      server.on("error", (error: NodeJS.ErrnoException) => {
        if (error.code === "EADDRINUSE") {
          const nextPort = port + 1;
          if (nextPort <= port + 10) {
            console.warn(`Port ${port} is busy, trying ${nextPort}...`);
            server.close(() => resolve(listenOnPort(nextPort)));
            return;
          }
        }
        reject(error);
      });
    });
  };

  app.use(express.json());

  const buildWorkflowFallback = (description?: string) => `**[Aether AI Compiled Workflow Plan]**

⚡ **Phase 1: Ingestion & Schema Alignment**
*   **Action**: Instantiates secure database proxy connection to target database sources.
*   **Result**: Synchronized workflow inputs under temporary context variables.

🧠 **Phase 2: Deep Context Validation & Score Formulation**
*   **Action**: Dispatches specialized Analyst Agent to evaluate the requested workflow objective.
*   **Result**: Real-time task decomposition compiled into a validated execution plan for ${description || "the provided workflow"}.

📬 **Phase 3: Secure Delivery & Notification Dispatch**
*   **Action**: Formats outputs and streams them through the configured delivery channels.
*   **Result**: Pipeline completed with self-healing logging checkpoints verified.`;

  const buildContactFallback = (name: string, company: string, message: string) => `Hello ${name}, 

Thank you for contacting the Aether AI Enterprise Solutions team. We have received your query regarding system orchestration. 

A dedicated Solutions Architect from our San Francisco headquarters will evaluate your message and contact you with a customized proof-of-concept pipeline proposal within 4 business hours.

Best regards,
The Aether Enterprise Team`;

  // Safe lazy-loaded Gemini AI client
  let ai: GoogleGenAI | null = null;
  const getGeminiClient = () => {
    if (!ai) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return null;
      }
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  };

  // API Endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Server-side AI text generation proxy
  app.post("/api/gemini/generate", async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const client = getGeminiClient();
      if (!client) {
        return res.json({ text: buildContactFallback("there", "your organization", prompt) });
      }

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: systemInstruction
          ? {
              systemInstruction,
              temperature: 0.7,
            }
          : {
              temperature: 0.7,
            },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.warn("Gemini API unavailable, using fallback response:", error.message || error);
      res.json({ text: buildContactFallback("there", "your organization", req.body?.prompt || "your request") });
    }
  });

  // Mock workspace, features, and pricing suggestions powered by Gemini internally if called
  app.post("/api/gemini/generate-workflow", async (req, res) => {
    try {
      const { description } = req.body;
      const client = getGeminiClient();
      const systemInstruction = 
        "You are an elite product designer and AI architect. Given a description of a user's workflow, generate a structured, highly premium workflow plan with 3 phases. Return raw text describing each phase elegantly.";

      if (!client) {
        return res.json({ text: buildWorkflowFallback(description) });
      }
      
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Workflow description: ${description || "General customer support automation"}`,
        config: { systemInstruction },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.warn("Gemini workflow generation unavailable, using fallback response:", error.message || error);
      res.json({ text: buildWorkflowFallback(req.body?.description) });
    }
  });

  // Mount Vite development middleware or serve production assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(appRoot, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const actualPort = await listenOnPort(PORT);
  console.log(`[Aether AI Server] running on http://${HOST}:${actualPort} (${process.env.NODE_ENV || "development"} mode)`);
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
