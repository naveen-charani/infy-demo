import { db } from "@/lib/firebaseAdmin";
import jwt from "jsonwebtoken";

async function handleUpdate(req) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return Response.json({ error: "Token missing or invalid format" }, { status: 401 });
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

    const { id, name, email, phone } = body;

    const url = new URL(req.url);
    const queryId = url.searchParams.get("id");
    const userId = id || queryId;

    if (!userId) {
      return Response.json({ error: "User ID is required" }, { status: 400 });
    }

    const userRef = db.ref(`users/${userId}`);
    const snapshot = await userRef.once("value");

    if (!snapshot.exists()) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email;
    if (phone !== undefined) updates.phone = phone;

    if (Object.keys(updates).length === 0) {
      return Response.json({ error: "No valid fields to update were provided" }, { status: 400 });
    }
    
    updates.updatedAt = new Date().toISOString();

    await userRef.update(updates);

    return Response.json({
      message: "User updated successfully",
      id: userId,
      updates
    }, { status: 200 });

  } catch (error) {
    console.error("UPDATE USER ERROR:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export { handleUpdate as PUT, handleUpdate as POST, handleUpdate as PATCH };
