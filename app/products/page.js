"use client"
import { useState, useEffect } from "react"
import ProductCard from "../components/ProductCard"
import FilterSidebar from "../components/FilterSidebar"

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [filters, setFilters] = useState({
    categories: [],
    price: [0, 200000],
  })

  // Fetch products whenever filters change
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)

        const params = new URLSearchParams()
        if (filters.categories.length > 0) {
          params.set("category", filters.categories.join(","))
        }
        params.set("minPrice", filters.price[0])
        params.set("maxPrice", filters.price[1])

        console.log("Fetching with params:", params.toString())

        const res = await fetch(`/api/products?${params.toString()}`)

        let data = {}
        try {
          data = await res.json()
        } catch {
          data = {}
        }

        if (!res.ok) {
          throw new Error(data.error || "Failed to load products")
        }

        setProducts(data.items || [])
      } catch (err) {
        console.error("Failed to fetch products:", err)
        setError(err.message)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [filters])

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
      {/* Sidebar with filters */}
      <div className="md:col-span-1">
        <FilterSidebar onFilterChange={setFilters} />
      </div>

      {/* Product listing */}
      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p className="text-red-500">⚠ {error}</p>
        ) : products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  )
}
