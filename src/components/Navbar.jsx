



import { useState } from "react";
import { Link } from "react-router-dom";
import { FaSchool, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center text-2xl font-bold">
          <FaSchool className="text-white text-3xl mr-2" /> Sunrise Academy
        </a>

        {/* Hamburger Icon (Mobile) */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex space-x-16 text-lg">
          <Link to="/" className="hover:text-yellow-300">Home</Link>
          <Link to="/about" className="hover:text-yellow-300">About</Link>
          <Link to="/facilities" className="hover:text-yellow-300">Facilities</Link>
          <Link to="/admission" className="hover:text-yellow-300">Admission</Link>
          <Link to="/contact" className="hover:text-yellow-300">Contact</Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col mt-4 space-y-3 text-center bg-blue-600 py-4 rounded-lg shadow-md">
          <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300">Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300">About</Link>
          <Link to="/facilities" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300">Facilities</Link>
          <Link to="/admission" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300">Admission</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300">Contact</Link>
        </div>
      )}
    </nav>
  );
}
