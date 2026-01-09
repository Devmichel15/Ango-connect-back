import express from "express";
import type { Request, Response, NextFunction } from "express";
import cors from "cors";
import postRoutes from "./src/routes/postRoutes";
import governmentRoutes from "./src/routes/governmentRoutes";
import municipalityRoutes from "./src/routes/municipalityRoutes";

const app = express();

app.use(cors());

// Middleware to enforce Content-Type for POST and PUT requests
app.use((req: Request, res: Response, next: NextFunction) => {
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

app.use(express.json());

app.get("/", (req: Request, res: Response): void => {
  res.status(200).json({ message: "Welcome to Angola Connect API" });
});

app.use("/posts", postRoutes);
app.use("/governments", governmentRoutes);
app.use("/municipalities", municipalityRoutes);

// Global error handler
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof SyntaxError && err.message.includes('JSON')) {
    console.error('JSON parsing error:', err.message);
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
