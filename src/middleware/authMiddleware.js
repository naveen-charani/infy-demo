import jwt from "jsonwebtoken";

export function verifyToken(req) {
  try {
    const token = req.headers.get("authorization")?.split(" ")[1];

    if (!token) {
      return { error: "Token missing" };
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    return { decoded };
  } catch (error) {
    return { error: "Invalid token" };
  }
}