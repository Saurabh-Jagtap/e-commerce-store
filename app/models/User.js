import mongoose from "mongoose";

const UserSchema = new mongoose.Schema( { 
    name: { type: String, trim: true }, 
    email: { 
        type: String, required: true, 
        unique: true, 
        lowercase: true, 
        index: true 
    }, 
    password: { type: String, required: true, select: false }, 
    })
export default mongoose.models.User || mongoose.model("User", UserSchema);