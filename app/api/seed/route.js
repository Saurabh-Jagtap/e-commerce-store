import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/mongoose"
import Product from "@/app/models/Product"

export async function GET() {
  try {
    await dbConnect()

    const products = [
      {
        name: "iPhone 16",
        category: "Electronics",
        price: 79999,
        stock: 10,
        image: "/iphone16.jpg",
      },
      {
        name: "MacBook Air M2",
        category: "Electronics",
        price: 119999,
        stock: 5,
        image: "/macbookAirM2.jpg",
      },
      {
        name: "Samsung Galaxy S24",
        category: "Electronics",
        price: 74999,
        stock: 12,
        image: "/samsungGalaxyS24.jpg",
      },
      {
        name: "Nike Air Max",
        category: "Footwear",
        price: 9999,
        stock: 20,
        image: "/nikeAirMax.jpeg",
      },
      {
        name: "Adidas Ultraboost",
        category: "Footwear",
        price: 8999,
        stock: 15,
        image: "/AdidasUltraboost.jpg",
      },
      {
        name: "Levi’s Denim Jacket",
        category: "Clothing",
        price: 5999,
        stock: 25,
        image: "/LeviDenimJacket.jpg",
      },
      {
        name: "Puma T-Shirt",
        category: "Clothing",
        price: 1499,
        stock: 30,
        image: "/PumaT-Shirt.jpg",
      },
      {
        name: "Woodland Boots",
        category: "Footwear",
        price: 6999,
        stock: 8,
        image: "/WoodlandBoots.png",
      },
    ]

    await Product.deleteMany()
    await Product.insertMany(products)

    return NextResponse.json({ message: "Database seeded successfully!" })
  } catch (err) {
    return NextResponse.json(
      { error: "Seeding failed", details: err.message },
      { status: 500 }
    )
  }
}
