import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { dbConnect } from "./mongoose"
import User from "@/app/models/User"

export const authOptions = {
    session: { strategy: "jwt" },

    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                try {
                    if (!credentials?.email || !credentials?.password) return null

                    await dbConnect()
                    const email = credentials.email.toLowerCase().trim()
                    console.log("Authorize: trying", email)

                    const user = await User.findOne({ email }).select("+password")
                    if (!user) {
                        console.log("Authorize: no user")
                        return null
                    }

                    if (!user.password) {
                        console.log("Authorize: no password on user")
                        return null
                    }

                    const ok = await bcrypt.compare(credentials.password, user.password)
                    console.log("Authorize: password match =", ok)

                    if (!ok) return null

                    // Important: return object with id
                    return {
                        id: user._id.toString(),
                        name: user.name,
                        email: user.email,
                        role: user.role,
                    }
                } catch (e) {
                    console.error("Authorize error:", e)
                    return null
                }
            },
        }),
    ],

    // ✅ Add these callbacks
    callbacks: {
  async jwt({ token, user }) {
    // When user logs in
    if (user) {
      token.id = user.id || user._id?.toString()   // force attach
      token.email = user.email
    }
    return token
  },
  async session({ session, token }) {
    if (session?.user) {
      session.user.id = token.id                  // now always exists
      session.user.email = token.email            // keep email consistent
    }
    return session
  },
}

}
