import Link from 'next/link'
import { Post } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const category = post.metadata?.category
  const author = post.metadata?.author
  const title = getMetafieldValue(post.metadata?.title) || post.title

  if (featured) {
    return (
      <Link href={`/posts/${post.slug}`} className="group block">
        <article className="grid md:grid-cols-2 gap-8 items-center">
          {featuredImage && (
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}
          <div className="space-y-4">
            {category && (
              <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-700 bg-accent-100 rounded-full">
                {getMetafieldValue(category.metadata?.name) || category.title}
              </span>
            )}
            <h2 className="text-3xl md:text-4xl font-bold leading-tight group-hover:text-accent-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
              {title}
            </h2>
            {author && (
              <div className="flex items-center gap-3 pt-2">
                {author.metadata?.profile_picture && (
                  <img
                    src={`${author.metadata.profile_picture.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                    alt={author.title}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                )}
                <span className="text-sm text-gray-600">
                  By <span className="font-medium text-gray-900">{getMetafieldValue(author.metadata?.name) || author.title}</span>
                </span>
              </div>
            )}
          </div>
        </article>
      </Link>
    )
  }

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="space-y-4">
        {featuredImage && (
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="space-y-2">
          {category && (
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent-700">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </span>
          )}
          <h3 className="text-xl font-bold leading-tight group-hover:text-accent-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
            {title}
          </h3>
          {author && (
            <p className="text-sm text-gray-600">
              By {getMetafieldValue(author.metadata?.name) || author.title}
            </p>
          )}
        </div>
      </article>
    </Link>
  )
}