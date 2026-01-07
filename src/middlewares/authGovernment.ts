import type { Request, Response, NextFunction } from "express";
import * as jwt from "jsonwebtoken";

export const authGovernment = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token não fornecido" });
  }

  const [, token] = authHeader.split(" ");

  try {
    const secret = process.env.JWT_SECRET || "secret";
    const decoded = jwt.verify(token, secret) as any;

    if (typeof decoded === "object" && "governmentId" in decoded) {
      req.governmentId = decoded.governmentId;
      return next();
    }

    return res.status(401).json({ error: "Token inválido" });
  } catch (error) {
    return res.status(401).json({ error: "Token inválido" });
  }
};
