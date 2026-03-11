import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "db.json");

function getDb() {
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ admins: [] }));
  }
  return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
}

function saveDb(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

export async function POST(req) {
  try {
    const body = await req.json();
    console.log("BODY:", body);

    const { name, email, password } = body;

    if (!name || !email || !password) {
      return Response.json(
        { error: "All fields required" },
        { status: 400 }
      );
    }

    const db = getDb();
    
    // Check if user already exists
    if (db.admins.find(admin => admin.email === email)) {
      return Response.json(
        { error: "Admin already exists" },
        { status: 409 }
      );
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newAdmin = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };

    db.admins.push(newAdmin);
    saveDb(db);

    return Response.json({
      message: "Admin registered successfully",
      id: newAdmin.id
    });

  } catch (error) {
    console.error("ERROR:", error);
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}