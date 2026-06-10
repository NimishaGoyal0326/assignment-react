export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
          Quo
        </div>
        <nav className="hidden md:flex gap-8">
          <a href="#team" className="text-gray-700 hover:text-gray-900 transition">Team</a>
          <a href="#offer" className="text-gray-700 hover:text-gray-900 transition">What We Offer</a>
          <a href="#collaboration" className="text-gray-700 hover:text-gray-900 transition">About Us</a>
          <a href="#newsletter" className="text-gray-700 hover:text-gray-900 transition">Newsletter</a>
        </nav>
        <button className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition">
          Get Started
        </button>
      </div>
    </header>
  )
}
