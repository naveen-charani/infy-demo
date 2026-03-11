import { db } from "@/lib/firebaseAdmin";
import jwt from "jsonwebtoken";

export async function GET(req) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return Response.json({ error: "Token missing or invalid format. Please provide a Bearer token." }, { status: 401 });
    }
    
    const token = authHeader.split(" ")[1];
    if (!token) {
      return Response.json({ error: "Token missing" }, { status: 401 });
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET || "fallback_secret_key_for_testing");
    } catch (err) {
      return Response.json({ error: "Invalid or expired token. Please login again." }, { status: 401 });
    }

    const snapshot = await db.ref("users").once("value");
    const data = snapshot.val();
    
    const users = [];
    if (data) {
      for (const [key, value] of Object.entries(data)) {
        users.push({ id: key, ...value });
      }
    }

    return Response.json({
      message: "Users fetched successfully",
      users
    }, { status: 200 });

  } catch (error) {
    console.error("LIST USERS ERROR:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}