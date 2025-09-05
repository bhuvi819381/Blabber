import { connectDB } from "@/lib/mongodb"
import Post from "@/models/Post"
import { NextResponse } from "next/server"

// GET all posts
export async function GET() {
  await connectDB()
  const posts = await Post.find().sort({ createdAt: -1 })
  return NextResponse.json(posts)
}

// CREATE a new post
export async function POST(req: Request) {
  try {
    await connectDB()
    const body = await req.json()
    const post = await Post.create(body)
    return NextResponse.json(post, { status: 201 })
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    )
  }
}
