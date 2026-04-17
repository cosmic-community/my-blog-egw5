import Link from 'next/link'
import { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <Link href={`/categories/${category.slug}`} className="group block">
      <article className="p-6 rounded-xl bg-gradient-to-br from-accent-50 to-white border border-accent-100 hover:border-accent-300 hover:shadow-lg transition-all">
        <h3 className="text-xl font-bold group-hover:text-accent-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
          {name}
        </h3>
        {description && (
          <p className="text-sm text-gray-600 mt-2 line-clamp-3">
            {description}
          </p>
        )}
        <div className="mt-4 text-sm font-medium text-accent-600 group-hover:text-accent-700">
          Browse posts →
        </div>
      </article>
    </Link>
  )
}