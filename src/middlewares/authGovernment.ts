// authGovernment.ts
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

/**
 * Extends Express Request interface to include governmentId
 */
declare global {
  namespace Express {
    interface Request {
      governmentId?: number;
    }
  }
}

/**
 * Custom JWT payload type
 */
interface JwtPayloadCustom {
  id: number;
  // outros campos que você possa adicionar no token
}

/**
 * Middleware para autenticação de governo via JWT
 * @param req - Express Request
 * @param res - Express Response
 * @param next - Express NextFunction
 */
export const authGovernment = (req: Request, res: Response, next: NextFunction) => {
  // Função auxiliar para responder 401
  const unauthorized = (message: string) =>
    res.status(401).json({ success: false, message, error: "INVALID_TOKEN" });

  // Função auxiliar para responder 500
  const serverError = (message: string) =>
    res.status(500).json({ success: false, message, error: "INTERNAL_ERROR" });

  const authHeader = req.headers.authorization;

  if (!authHeader) return unauthorized("Token não fornecido");
  if (!authHeader.startsWith("Bearer ")) return unauthorized("Formato de token inválido");

  const token = authHeader.split(" ")[1];
  if (!token) return unauthorized("Token não fornecido");

  const secret = process.env.JWT_SECRET;
  if (!secret) return serverError("JWT_SECRET não definido no servidor");

  try {
    // Verifica o token e tipa corretamente
    const decoded = jwt.verify(token, secret) as JwtPayloadCustom | string;

    if (
      typeof decoded === "object" &&
      decoded !== null &&
      "id" in decoded &&
      typeof decoded.id === "number"
    ) {
      req.governmentId = decoded.id;
      return next();
    } else {
      console.warn("Payload inválido:", decoded);
      return unauthorized("Token inválido");
    }
  } catch (error) {
    console.warn("Token verification failed:", error instanceof Error ? error.message : error);
    return unauthorized("Token inválido");
  }
};
