// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getCategoryBySlug, getPostsByCategory, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div>
      <section className="bg-gradient-to-b from-accent-50 to-white">
        <div className="container-custom py-16">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 text-sm font-semibold uppercase tracking-wider text-accent-700">
              Category
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              {name}
            </h1>
            {description && (
              <p className="text-lg text-gray-700 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="container-custom py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
          {posts.length} {posts.length === 1 ? 'Post' : 'Posts'}
        </h2>
        {posts.length === 0 ? (
          <p className="text-gray-600">No posts in this category yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}