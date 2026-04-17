// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getAuthorBySlug, getPostsByAuthor, getMetafieldValue } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)
  const email = getMetafieldValue(author.metadata?.email)
  const website = getMetafieldValue(author.metadata?.website)
  const profilePicture = author.metadata?.profile_picture

  return (
    <div>
      {/* Author Hero */}
      <section className="bg-gradient-to-b from-accent-50 to-white">
        <div className="container-custom py-16">
          <div className="max-w-3xl mx-auto text-center">
            {profilePicture ? (
              <img
                src={`${profilePicture.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
                alt={name}
                className="w-32 h-32 rounded-full object-cover mx-auto mb-6 shadow-lg"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-accent-200 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-5xl font-bold text-accent-700">
                  {name.charAt(0)}
                </span>
              </div>
            )}
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              {name}
            </h1>
            {bio && (
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {bio}
              </p>
            )}
            <div className="flex items-center justify-center gap-6 text-sm">
              {email && (
                <a href={`mailto:${email}`} className="text-accent-600 hover:text-accent-700 font-medium">
                  {email}
                </a>
              )}
              {website && (
                <a href={website} target="_blank" rel="noopener noreferrer" className="text-accent-600 hover:text-accent-700 font-medium">
                  Website ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Author Posts */}
      <section className="container-custom py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
          Posts by {name}
        </h2>
        {posts.length === 0 ? (
          <p className="text-gray-600">No posts yet from this author.</p>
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