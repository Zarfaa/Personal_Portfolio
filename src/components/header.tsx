import { FaBriefcase, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <nav className="relative bg-[#d7a94b] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">

          {/* Left: Home */}
          <div className="flex shrink-0 items-center">
            <Link to="/" className="flex items-center">
              <FaHome className="w-6 h-6 text-gray-300 hover:text-white transition-colors" />
            </Link>
          </div>

          {/* Middle Links */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="hidden sm:block pointer-events-auto">
              <div className="flex space-x-4">

                <Link
                  to="/about"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  About Me
                </Link>

                <Link
                  to="/services"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  Services
                </Link>

                <Link
                  to="/projects"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  Projects
                </Link>

              </div>
            </div>
          </div>

          {/* Right Button */}
          <div className="flex shrink-0 items-center z-10 bg-black rounded-md p-2 text-gray-300 hover:text-white transition">
            <Link to="/contact" className="flex items-center">
              Hire me
              <FaBriefcase className="w-6 h-6 pl-2" />
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
};