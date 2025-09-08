"use client"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import ProductCard from "./components/ProductCard"

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products")
        const data = await res.json()
        console.log("Fetched products:", data)

        if (!res.ok) throw new Error(data.error || "Failed to load products")

        setProducts(data.items || [])   // <-- FIX: use data.items
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])


  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gray-100 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to HappyHamper</h1>
        <p className="text-lg text-gray-600 mb-6">
          Your one-stop shop for Electronics, Clothing, and more.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>

        {loading && <p className="text-gray-500">Loading products...</p>}
        {error && <p className="text-red-500">⚠ {error}</p>}

        {!loading && !error && (
          <>
            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.slice(0, 3).map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No products available.</p>
            )}
          </>
        )}

        <div className="text-center mt-8">
          <Link
            href="/products"
            className="text-blue-600 font-medium hover:underline"
          >
            View All Products →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50 py-16 px-6">
        <h2 className="text-2xl font-semibold text-center mb-10">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg cursor-pointer">
            Electronics
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg cursor-pointer">
            Clothing
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg cursor-pointer">
            Footwear
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg cursor-pointer">
            Accessories
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-6 text-center">
        <div className="p-6 bg-gray-100 rounded-lg">
          <h3 className="font-bold text-lg mb-2">🚚 Fast Delivery</h3>
          <p>Get your orders delivered quickly and safely.</p>
        </div>
        <div className="p-6 bg-gray-100 rounded-lg">
          <h3 className="font-bold text-lg mb-2">🔒 Secure Payment</h3>
          <p>We offer multiple secure payment methods.</p>
        </div>
        <div className="p-6 bg-gray-100 rounded-lg">
          <h3 className="font-bold text-lg mb-2">⭐ Quality Products</h3>
          <p>We handpick only the best products for you.</p>
        </div>
      </section>
    </main>
  )
}
