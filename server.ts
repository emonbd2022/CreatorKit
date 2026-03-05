import express from "express";
import { createServer as createViteServer } from "vite";
import generateHandler from "./api/generate";

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// API Routes
app.post("/api/generate", generateHandler);

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static file serving (if built)
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
