import { db } from "@/lib/firebaseAdmin";
import jwt from "jsonwebtoken";

async function handleDelete(req) {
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

    const url = new URL(req.url);
    let userId = url.searchParams.get("id");

    if (!userId) {
      try {
        const body = await req.json();
        userId = body.id;
      } catch (err) {
        // Body reading failures shouldn't crash if we are in GET/DELETE where body is optional or missing
      }
    }

    if (!userId) {
      return Response.json({ error: "User ID is required. Pass it in search params (?id=...) or JSON body." }, { status: 400 });
    }

    const userRef = db.ref(`users/${userId}`);
    const snapshot = await userRef.once("value");

    if (!snapshot.exists()) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    await userRef.remove();

    return Response.json({
      message: "User deleted successfully",
      id: userId
    }, { status: 200 });

  } catch (error) {
    console.error("DELETE USER ERROR:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

export { handleDelete as DELETE, handleDelete as POST, handleDelete as GET };
