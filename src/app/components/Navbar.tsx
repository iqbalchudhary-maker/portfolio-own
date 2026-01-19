import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        {/* Logo / Name */}
       <h1 className="text-xl font-bold text-green-400">
      <Link href="/" className="hover:underline">
        Abbas-Bhatti Portfolio
      </Link>
    </h1>

        {/* Links */}
        <div className="flex gap-8">
          <Link href="/" className="hover:text-green-400 transition">
            Home Page
          </Link>
          <Link href="/about" className="hover:text-green-400 transition">
            About Me
          </Link>
          <Link href="/projects" className="hover:text-green-400 transition">
            View My Projects
          </Link>
          <Link href="/contact" className="hover:text-green-400 transition">
            Contact Me
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
