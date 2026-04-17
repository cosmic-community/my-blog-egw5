// app/posts/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts, getMetafieldValue } from '@/lib/cosmic'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const allPosts = await getAllPosts()
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 3)

  const featuredImage = post.metadata?.featured_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const content = getMetafieldValue(post.metadata?.content)
  const tags = getMetafieldValue(post.metadata?.tags)
  const tagList = tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : []

  return (
    <article>
      {/* Hero */}
      <header className="container-custom pt-12 pb-8 max-w-4xl">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block mb-6 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-700 bg-accent-100 rounded-full hover:bg-accent-200 transition-colors"
          >
            {getMetafieldValue(category.metadata?.name) || category.title}
          </Link>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
          {title}
        </h1>
        {author && (
          <Link href={`/authors/${author.slug}`} className="inline-flex items-center gap-3 group">
            {author.metadata?.profile_picture && (
              <img
                src={`${author.metadata.profile_picture.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              <div className="font-medium group-hover:text-accent-600 transition-colors">
                {getMetafieldValue(author.metadata?.name) || author.title}
              </div>
              <div className="text-sm text-gray-500">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>
          </Link>
        )}
      </header>

      {/* Featured Image */}
      {featuredImage && (
        <div className="container-custom max-w-5xl">
          <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-gray-100">
            <img
              src={`${featuredImage.imgix_url}?w=2000&h=1125&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="container-custom max-w-3xl py-12">
        {content && (
          <div
            className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-accent-600 hover:prose-a:text-accent-700"
            style={{ fontFamily: 'Inter, sans-serif' }}
            dangerouslySetInnerHTML={{ __html: content }}
          />
        )}

        {/* Tags */}
        {tagList.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {tagList.map((tag) => (
                <span key={tag} className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-gray-50 py-16 mt-12">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
              More to Read
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((related) => {
                const relImage = related.metadata?.featured_image
                const relTitle = getMetafieldValue(related.metadata?.title) || related.title
                return (
                  <Link key={related.id} href={`/posts/${related.slug}`} className="group block">
                    <article className="space-y-3">
                      {relImage && (
                        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white">
                          <img
                            src={`${relImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                            alt={relTitle}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <h3 className="text-lg font-bold group-hover:text-accent-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {relTitle}
                      </h3>
                    </article>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}