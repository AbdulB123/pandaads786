import { useState } from "react"
import { Link } from "react-router-dom"
import { FiSearch, FiMenu, FiX } from "react-icons/fi"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-md px-6 py-4">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          <span className="text-pink-500">panda</span> ads
        </Link>

        {/* Hamburger / Close (Mobile) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/solution">Solution</Link></li>

          {/* Resources */}
          <li className="relative group cursor-pointer">
            <span>Resources</span>
            <ul className="absolute hidden group-hover:block bg-white shadow-lg mt-2 rounded-md w-48">
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/resources/insights">Insights</Link>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/resources/case-studies">Case Studies</Link>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/resources/newsroom">Newsroom</Link>
              </li>
            </ul>
          </li>

          {/* Tools */}
          <li className="relative group cursor-pointer">
            <span>Tools</span>
            <ul className="absolute hidden group-hover:block bg-white shadow-lg mt-2 rounded-md w-56">
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/tools/media-kit">Media Kit Generator</Link>
              </li>
              <li className="px-4 py-2 hover:bg-gray-100">
                <Link to="/tools/quiz">Marketer Personality Quiz</Link>
              </li>
            </ul>
          </li>

          <li><FiSearch size={20} className="cursor-pointer" /></li>

          <li>
            <Link
              to="/contact"
              className="bg-pink-500 text-white px-5 py-2 rounded-md hover:bg-pink-600 transition"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 text-gray-700 font-medium w-full">
          
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/solution" onClick={() => setMenuOpen(false)}>Solution</Link></li>

          <li className="border-t pt-2">Resources</li>
          <li className="pl-4">
            <Link to="/resources/insights" onClick={() => setMenuOpen(false)}>Insights</Link>
          </li>
          <li className="pl-4">
            <Link to="/resources/case-studies" onClick={() => setMenuOpen(false)}>Case Studies</Link>
          </li>
          <li className="pl-4">
            <Link to="/resources/newsroom" onClick={() => setMenuOpen(false)}>Newsroom</Link>
          </li>

          <li className="border-t pt-2">Tools</li>
          <li className="pl-4">
            <Link to="/tools/media-kit" onClick={() => setMenuOpen(false)}>Media Kit Generator</Link>
          </li>
          <li className="pl-4">
            <Link to="/tools/quiz" onClick={() => setMenuOpen(false)}>Marketer Personality Quiz</Link>
          </li>

          <li className="flex items-center gap-2 border-t pt-2">
            <FiSearch />
            <span>Search</span>
          </li>

          <li>
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block text-center bg-pink-500 text-white px-5 py-2 rounded-md hover:bg-pink-600 transition"
            >
              Contact Us
            </Link>
          </li>

        </ul>
      )}
    </nav>
  )
}
