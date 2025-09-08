// app/cart/page.js
"use client"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash2 } from "lucide-react"
import ProtectedRoute from "../components/ProtectedRoute"

export default function CartPage() {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await fetch("/api/cart")
        const data = await res.json()

        if (!res.ok) {
          throw new Error(data.error || "Failed to load cart")
        }

        setCart(data.items || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchCart()
  }, [])

  const formatINR = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(value) || 0)

  const handleQuantityChange = async (index, delta) => {
    try {
      const item = cart[index]
      const newQuantity = item.quantity + delta
      if (newQuantity < 1) return

      const res = await fetch("/api/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: item.product?._id || item._id,
          quantity: newQuantity,
        }),
      })

      if (res.ok) {
        const data = await res.json()
        setCart(data.items)
      }
    } catch (err) {
      console.error("Update failed:", err)
    }
  }

  const handleRemove = async (index) => {
    try {
      const item = cart[index]
      const res = await fetch("/api/cart", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: item.product?._id || item._id }),
      })

      if (res.ok) {
        const data = await res.json()
        setCart(data.items)
      }
    } catch (err) {
      console.error("Remove failed:", err)
    }
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,0)

  return (
    <ProtectedRoute>
      <div className="container max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Left column: Cart items */}
          <div className="md:col-span-2 space-y-3">
            {cart.length > 0 ? (
              cart.map((item, index) => (
                <Card
                  key={item.product?._id || item._id || index}
                  className="flex flex-row items-center gap-4 p-4 rounded-xl shadow-sm"
                >
                  {/* Left: Product Image */}
                  <div className="w-28 h-28 relative flex-shrink-0">
                    <Image
                      src={item.product?.image || "/no-image.png"}
                      alt={item.product?.name || "Product"}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>

                  {/* Right: Content */}
                  <div className="flex-1 flex items-center justify-between h-full">
                    <div>
                      <h3 className="font-medium text-lg my-1">
                        {item.product?.name || "Unknown Product"}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Price: {formatINR(item.product?.price)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    {/* Quantity + Remove buttons */}
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label="Decrease"
                          onClick={() => handleQuantityChange(index, -1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-10 text-center text-sm">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label="Increase"
                          onClick={() => handleQuantityChange(index, 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500"
                          onClick={() => handleRemove(index)}
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-10">
                <Image
                  src="/empty-cart.png"
                  alt="Empty cart"
                  width={150}
                  height={150}
                  className="mx-auto mb-4"
                />
                <p className="text-lg font-medium">Your cart is empty</p>
                <Button asChild className="mt-4">
                  <Link href="/products">Shop Now</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Right column: Order summary */}
          <div>
            <Card className="p-6 rounded-2xl shadow-md sticky top-20">
              <h2 className="font-bold text-xl mb-4">Order Summary</h2>
              <div className="flex justify-between text-sm mb-2">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span>Shipping</span>
                <span>₹40</span>
              </div>
              <div className="flex justify-between font-semibold text-lg border-t pt-2">
                <span>Total</span>
                <span>{formatINR(subtotal + 40)}</span>
              </div>
              <Button className="w-full mt-4">Proceed to Checkout</Button>
            </Card>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
