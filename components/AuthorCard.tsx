import Link from 'next/link'
import { Author } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface AuthorCardProps {
  author: Author
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const profilePicture = author.metadata?.profile_picture
  const name = getMetafieldValue(author.metadata?.name) || author.title
  const bio = getMetafieldValue(author.metadata?.bio)

  return (
    <Link href={`/authors/${author.slug}`} className="group block">
      <article className="p-6 rounded-xl border border-gray-200 hover:border-accent-300 hover:shadow-lg transition-all bg-white">
        <div className="flex items-start gap-4">
          {profilePicture ? (
            <img
              src={`${profilePicture.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
              alt={name}
              className="w-16 h-16 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-accent-100 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-accent-700">
                {name.charAt(0)}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold group-hover:text-accent-600 transition-colors">
              {name}
            </h3>
            {bio && (
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {bio}
              </p>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}