"use client"
export default function CartItem({ item, setCart }) {
  const updateQuantity = async (quantity) => {
    const res = await fetch("/api/cart", {
      method: "PUT",
      body: JSON.stringify({ productId: item.product._id, quantity }),
    })
    if (res.ok) setCart(await res.json())
  }

  const removeItem = async () => {
    const res = await fetch("/api/cart", {
      method: "DELETE",
      body: JSON.stringify({ productId: item.product._id }),
    })
    if (res.ok) setCart(await res.json())
  }

  return (
    <div className="flex justify-between items-center border p-4 rounded-lg">
      <div>
        <p className="font-semibold">{item.product.name}</p>
        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => updateQuantity(item.quantity - 1)}
          disabled={item.quantity <= 1}
          className="px-2 py-1 bg-gray-200 rounded"
        >
          -
        </button>
        <button
          onClick={() => updateQuantity(item.quantity + 1)}
          className="px-2 py-1 bg-gray-200 rounded"
        >
          +
        </button>
        <button
          onClick={removeItem}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
