import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/mongoose"

export async function GET() { 
    const started = Date.now() 
    try { 
        await dbConnect()
        return NextResponse.json({ 
            service: "api", 
            db: "ok", 
            uptime: process.uptime(), 
            ms: Date.now() - started, 
            time: new Date().toISOString(), }) 
        } catch (e) { 
            return NextResponse.json( { 
                service: "api", 
                db: "down", 
                error: e.message,  
                time: new Date().toISOString(), 
            }, { status: 500 } ) } }