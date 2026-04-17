import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: 'All Posts | My Blog',
  description: 'Browse all posts on My Blog',
}

export default async function PostsPage() {
  const posts = await getAllPosts()

  return (
    <div className="container-custom py-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          All Posts
        </h1>
        <p className="text-lg text-gray-600">
          Explore our complete collection of posts and stories.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-600">No posts yet. Check back soon!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}