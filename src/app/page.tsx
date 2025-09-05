import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

export const dynamic = "force-dynamic" // so Next doesn't cache

async function getPosts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/posts`, {
    cache: "no-store",
  })
  return res.json()
}

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Blabber</h1>
        <Link
          href="/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Create Post
        </Link>
      </div>

      <div className="space-y-4">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">No posts yet. Be the first!</p>
        ) : (
          posts.map((post: any) => (
            <Card key={post._id}>
              <CardHeader>
                <CardTitle>
                  <Link href={`/post/${post._id}`} className="hover:underline">
                    {post.title}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {post.content.slice(0, 120)}...
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Avatar className="h-6 w-6">
                    {post.author?.image ? (
                      <AvatarImage src={post.author.image} />
                    ) : (
                      <AvatarFallback>
                        {post.author?.name?.[0] || "?"}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <span>{post.author?.name || "Anonymous"}</span>
                  <span>·</span>
                  <span>
                    {formatDistanceToNow(new Date(post.createdAt), {
                      addSuffix: true,
                    })}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </main>
  )
}
