import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white shadow-md z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="text-2xl font-bold">Kinfield</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 font-medium">
          <li><a href="/home" className="block hover:text-gray-400">Home</a></li>  
          <li><a href="/teamlist" className="block hover:text-gray-400">Team List</a></li>  
          <li><a href="/help" className="block hover:text-gray-400">Help</a></li>
          <li><a href="/contact" className="block hover:text-gray-400">Contact Us</a></li>
        </ul>

        {/* Sign In (Desktop) */}
        

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-black px-4 py-2 space-y-2">
          <li><a href="#teamlist" className="block hover:text-gray-400">Team List</a></li>
          <li><a href="#help" className="block hover:text-gray-400">Help</a></li>
          <li><a href="#contact" className="block hover:text-gray-400">Contact Us</a></li>
        
        </ul>
      )}
    </nav>
  );
}
