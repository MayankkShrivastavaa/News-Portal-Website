import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-10 bg-gray-900 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-2xl font-bold">NewsSphere</h2>
          <p className="mt-1 text-gray-400">
            Headlines from around the world. Stories from their original sources.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex gap-6 text-gray-300">
          <Link to="/about" className="transition hover:text-white">
            About
          </Link>
          <Link to="/contact" className="transition hover:text-white">
            Contact
          </Link>
        </nav>
      </div>

      <div className="border-t border-gray-700 py-3 text-center text-sm text-gray-400">
        &copy; 2026 NewsSphere. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
