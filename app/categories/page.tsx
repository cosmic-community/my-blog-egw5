import { getAllCategories } from '@/lib/cosmic'
import CategoryCard from '@/components/CategoryCard'

export const metadata = {
  title: 'Categories | My Blog',
  description: 'Browse posts by category',
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="container-custom py-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          Categories
        </h1>
        <p className="text-lg text-gray-600">
          Browse our posts organized by topic and interest.
        </p>
      </div>

      {categories.length === 0 ? (
        <p className="text-gray-600">No categories yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  )
}