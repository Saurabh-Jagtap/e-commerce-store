import mongoose from "mongoose"

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, index: true },
  image: { type: String },
  stock: { type: Number, default: 0 },
  description: { type: String }
}, { timestamps: true })

export default mongoose.models.Product || mongoose.model("Product", ProductSchema)
