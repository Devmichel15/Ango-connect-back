import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import postRoutes from "./src/routes/postRoutes";
import governmentRoutes from "./src/routes/governmentRoutes";
import municipalityRoutes from "./src/routes/municipalityRoutes";

const app = express();

app.use(cors());

// Middleware to enforce Content-Type for POST and PUT requests
app.use((req: Request, res: Response, next: Function) => {
  if (['POST', 'PUT'].includes(req.method)) {
    const contentType = req.headers['content-type'];
    if (!contentType || !contentType.includes('application/json')) {
      return res.status(400).json({
        success: false,
        message: 'Content-Type must be application/json',
        error: 'BAD_REQUEST'
      });
    }
  }
  next();
});

// Temporary debug route for JSON inspection (REMOVE AFTER DEBUGGING)
app.post('/debug-json', express.raw({ type: 'application/json' }), (req: Request, res: Response) => {
  console.log('Debug JSON - Headers:', JSON.stringify(req.headers, null, 2));
  const rawBody = req.body.toString();
  console.log('Debug JSON - Raw body:', rawBody);
  try {
    const parsed = JSON.parse(rawBody);
    res.json({ success: true, parsed, headers: req.headers });
  } catch (e) {
    console.error('Debug JSON - Parse error:', e.message);
    res.json({ success: false, error: e.message, raw: rawBody, headers: req.headers });
  }
});

app.use(express.json());

app.get("/", (req: Request, res: Response): void => {
  res.status(200).json({ message: "Welcome to Angola Connect API" });
});

app.use("/posts", postRoutes);
app.use("/governments", governmentRoutes);
app.use("/municipalities", municipalityRoutes);

// Global error handler
app.use((err: any, req: Request, res: Response, next: Function) => {
  if (err instanceof SyntaxError && err.message.includes('JSON')) {
    console.error('JSON parsing error:', err.message);
    console.error('Request headers:', JSON.stringify(req.headers, null, 2));
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON syntax',
      error: 'BAD_REQUEST'
    });
  }

  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: 'INTERNAL_ERROR'
  });
});

export default app;
