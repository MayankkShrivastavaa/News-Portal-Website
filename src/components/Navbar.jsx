import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          aria-label="NewsSphere home"
          className="flex items-center gap-3"
        >
          <img src="/favicon.svg" alt="" className="h-10 w-10" />
          <span className="text-2xl font-bold tracking-tight text-gray-900">
            News<span className="text-red-600">Sphere</span>
          </span>
        </Link>

        <div className="flex gap-8 font-medium text-lg text-gray-700"> 
          <Link
            to="/"
            className="hover:text-red-600 transition-all duration-300"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="hover:text-red-600 transition-all duration-300"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="hover:text-red-600 transition-all duration-300"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
