export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-20">
      <div className="container-custom py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            © {year} My Blog. Crafted with care.
          </p>
          <p className="text-sm text-gray-500">
            Powered by Next.js & Cosmic
          </p>
        </div>
      </div>
    </footer>
  )
}