// scripts/seed.js
import mongoose from "mongoose"
import dotenv from "dotenv"
import Product from "../app/models/Product.js"

dotenv.config({ path: ".env.local" })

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
    image: "/PumaT-Shirt",
  },
  {
    name: "Woodland Boots",
    category: "Footwear",
    price: 6999,
    stock: 8,
    image: "/WoodlandBoots.png",
  },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    await Product.deleteMany() // clears old data
    await Product.insertMany(products)
    console.log("✅ Database seeded with sample products")
    process.exit()
  } catch (err) {
    console.error("Seeding error:", err)
    process.exit(1)
  }
}

seed()
