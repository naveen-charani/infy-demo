import { db } from "@/lib/firebaseAdmin";
import jwt from "jsonwebtoken";

export async function POST(req) {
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
      return Response.json({ error: "Invalid or expired token" }, { status: 401 });
    }

    let body;
    try {
      body = await req.json();
    } catch (err) {
      return Response.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const { name, email, phone } = body;

    if (!name || !email) {
      return Response.json({ error: "Name and email are required fields" }, { status: 400 });
    }

    const ref = db.ref("users");
    const newUserRef = await ref.push({
      name,
      email,
      phone: phone || null,
      createdAt: new Date().toISOString()
    });

    return Response.json({
      message: "User created successfully",
      id: newUserRef.key
    }, { status: 201 });

  } catch (error) {
    console.error("CREATE USER ERROR:", error);
    return Response.json({
      error: "Internal server error"
    }, { status: 500 });
  }
}