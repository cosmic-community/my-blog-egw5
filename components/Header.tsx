import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">📝</span>
            <span className="text-xl font-bold tracking-tight group-hover:text-accent-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>
              My Blog
            </span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
              Home
            </Link>
            <Link href="/posts" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
              Posts
            </Link>
            <Link href="/authors" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
              Authors
            </Link>
            <Link href="/categories" className="text-sm font-medium text-gray-700 hover:text-accent-600 transition-colors">
              Categories
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}