"use client"; // Next.js 13+ app router hole

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // icon
import Reusable from "./Reusable";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  return (
    <div>
      <nav className="bg-white backdrop-blur-md border-b border-gray-800/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo / Brand */}
            <div className="shrink-0 flex items-center gap-2">
              {/* Ekhnane logo containter add hobe */}

              <Link
                href="/"
                className=" font-bold bg-linear-to-r from-[#ff8870] to-[#ff5634]
              hover:from-[#f16a4f] hover:to-[#ff4520]
                bg-clip-text text-transparent  text-2xl tracking-tight"
              >
                Home4Paws
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-10">
              <Reusable>
                {" "}
                <Link href="/">Home</Link>
              </Reusable>

              <Reusable>
                <Link href="/list">List</Link>
              </Reusable>
              <Reusable>
                <Link href="/about">About</Link>
              </Reusable>

              <div className="px-3 py-4">
                <Link
                  href="/login"
                  className="block w-full px-5 py-2  bg-linear-to-r from-[#ff8870] to-[#ff5634]
              hover:from-[#f16a4f] hover:to-[#ff4520]
                   text-white font-medium rounded-lg text-center text-base transition-all shadow-md hover:shadow-indigo-500/30 border"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
              >
                {isOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu (slide down) */}
        {isOpen && (
          <div className="md:hidden bg-black border-b border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/"
                className="block text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/list"
                className="block text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                List
              </Link>
              <Link
                href="/about"
                className="block text-gray-300 hover:text-white hover:bg-gray-900 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>

              <button className="px-3 py-4">
                <Link
                  href="/login"
                  className="block w-full px-5 py-2  bg-linear-to-r from-[#ff8870] to-[#ff5634]
                           hover:from-[#f16a4f] hover:to-[#ff4520]
                           text-white font-medium rounded-lg text-center text-base transition-all shadow-md hover:shadow-indigo-500/30 border"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
              </button>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
