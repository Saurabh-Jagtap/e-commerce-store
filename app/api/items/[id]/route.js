import { dbConnect } from "@/lib/mongoose"
import Product from "@/app/models/Product"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function PUT(req, { params }) {
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  if (session.user.role !== "admin") return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403 })

  await dbConnect()
  const data = await req.json()
  const item = await Product.findByIdAndUpdate(params.id, data, { new: true })
  if (!item) return new Response(JSON.stringify({ error: "Not found" }), { status: 404 })
  return new Response(JSON.stringify({ item }), { status: 200 })
}

export async function DELETE(req, { params }) {
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  if (session.user.role !== "admin") return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403 })

  await dbConnect()
  const item = await Product.findByIdAndDelete(params.id)
  if (!item) return new Response(JSON.stringify({ error: "Not found" }), { status: 404 })
  return new Response(JSON.stringify({ success: true }), { status: 200 })
}
