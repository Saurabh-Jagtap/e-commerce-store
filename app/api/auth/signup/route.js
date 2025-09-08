import { dbConnect } from "@/lib/mongoose"
import User from "@/app/models/User"
import bcrypt from "bcryptjs"

export async function POST(req) {
  try {
    const { name, email, password } = await req.json()

    if (!name || !email || !password) {
      return new Response(JSON.stringify({ error: "Missing fields" }), { status: 400 })
    }

    await dbConnect()
    const existing = await User.findOne({ email })
    if (existing) {
      return new Response(JSON.stringify({ error: "User already exists" }), { status: 400 })
    }

    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hashed })

    return new Response(JSON.stringify({ message: "User created", user: { id: user._id, email: user.email } }), { status: 201 })
  } catch (err) {
    console.error("Signup error:", err)
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 })
  }
}
