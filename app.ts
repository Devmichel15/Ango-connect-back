import express from "express";
import type { Request, Response } from "express";
import cors from "cors";
import postRoutes from "./src/routes/postRoutes";
import governmentRoutes from "./src/routes/governmentRoutes";
import municipalityRoutes from "./src/routes/municipalityRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response): void => {
  res.status(200).json({ message: "Welcome to Angola Connect API" });
});

app.use("/posts", postRoutes);
app.use("/governments", governmentRoutes);
app.use("/municipalities", municipalityRoutes);

export default app;
