import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { dbConnect } from "@/lib/mongoose"
import Cart from "@/app/models/Cart"
import Product from "@/app/models/Product"

// Get cart for logged-in user
export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  }

  await dbConnect()
  const cart = await Cart.findOne({ userId: session.user.id }).populate("items.product")

  return new Response(JSON.stringify({ items: cart?.items || [] }), { status: 200 })
}

// Add item to cart
export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return new Response(JSON.stringify({ error: "User ID missing from session" }), { status: 400 })
  }

  await dbConnect()
  const { productId, quantity } = await req.json()
  const userId = session.user.id

  let cart = await Cart.findOne({ userId })
  if (!cart) {
    cart = new Cart({ userId, items: [] })
  }

  const existingItem = cart.items.find((item) => item.product.toString() === productId)
  if (existingItem) {
    existingItem.quantity += quantity || 1
  } else {
    cart.items.push({ product: productId, quantity: quantity || 1 })
  }

  await cart.save()
  await cart.populate("items.product")

  return new Response(JSON.stringify({ items: cart.items }), { status: 200 })
}

// Update item quantity
export async function PUT(req) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  }

  await dbConnect()
  const { productId, quantity } = await req.json()
  const userId = session.user.id

  const cart = await Cart.findOne({ userId })
  if (!cart) {
    return new Response(JSON.stringify({ error: "Cart not found" }), { status: 404 })
  }

  const item = cart.items.find((i) => i.product.toString() === productId)
  if (item) {
    item.quantity = quantity
  }

  await cart.save()
  await cart.populate("items.product")

  return new Response(JSON.stringify({ items: cart.items }), { status: 200 })
}

// Remove item from cart
export async function DELETE(req) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 })
  }

  await dbConnect()
  const { productId } = await req.json()
  const userId = session.user.id

  const cart = await Cart.findOne({ userId })
  if (!cart) {
    return new Response(JSON.stringify({ error: "Cart not found" }), { status: 404 })
  }

  cart.items = cart.items.filter((i) => i.product && i.product.toString() !== productId)

  await cart.save()
  await cart.populate("items.product")

  return new Response(JSON.stringify({ items: cart.items }), { status: 200 })
}
