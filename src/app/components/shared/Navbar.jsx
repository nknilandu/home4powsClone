"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Reusable from "./Reusable";
import Logo from "./Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <nav className="bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}

            <Link href="/" className="font-bold text-xl tracking-tight -ml-13">
              <Logo></Logo>
            </Link>

            {/* Desktop */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                className="text-muted hover:text-primary transition"
                href="/about"
              >
                Learn more
              </Link>

              <Link
                href="/list"
                className="px-4 py-2 text-muted hover:text- transition"
              >
                Explore List
              </Link>

              <Link
                href="/login"
                className="px-4 py-2 rounded-xl bg-accent text-background font-semibold hover:bg-accent-2 transition"
              >
                Login
              </Link>
            </div>

            {/* Mobile button keep yours */}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
