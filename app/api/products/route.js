import { dbConnect } from "@/lib/mongoose"
import Product from "@/app/models/Product"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(req) {
  await dbConnect()
  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q") || ""
  const categoryParam = searchParams.get("category")
  const minPrice = Number(searchParams.get("minPrice") || 0)
  const maxPrice = Number(searchParams.get("maxPrice") || Number.MAX_SAFE_INTEGER)

  const filter = {
  price: { $gte: minPrice, $lte: maxPrice }
}

if (categoryParam) {
  const categories = categoryParam.split(",")
  filter.category = { $in: categories }
}

if (q) filter.name = { $regex: q, $options: "i" }

  const items = await Product.find(filter).sort({ createdAt: -1 })
  return new Response(JSON.stringify({ items }), { status: 200 })
}

// Create (admin only—adjust role logic if needed)
export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  // Example: restrict to admin
  if (session.user.role !== "admin") return new Response(JSON.stringify({ error: "Forbidden" }), { status: 403 })

  await dbConnect()
  const body = await req.json()
  const item = await Product.create(body)
  return new Response(JSON.stringify({ item }), { status: 201 })
}
