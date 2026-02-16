"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((p) => !p);
  const closeMenu = () => setIsOpen(false);

  // ✅ Close menu on ESC (only when open)
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // ✅ Lock body scroll ONLY when open
  useEffect(() => {
    if (!isOpen) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // ✅ If user rotates/expands screen to md+, close mobile menu automatically
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) closeMenu(); // md breakpoint
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <nav className="bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="font-bold text-xl tracking-tight flex items-center"
              onClick={closeMenu}
            >
              <Logo />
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
                className="text-muted hover:text-primary transition"
                href="/view-all-pets"
              >
                View all Pets
              </Link>

              <Link
                href="/login"
                className="px-4 py-2 rounded-xl bg-accent text-background font-semibold hover:bg-accent-2 transition"
              >
                Login
              </Link>
            </div>

            {/* ✅ Hamburger ONLY on small screens */}
            <button
              type="button"
              onClick={toggleMenu}
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-border bg-surface px-3 py-2 text-foreground hover:bg-surface-2 transition"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* ✅ Render drawer ONLY when clicked (isOpen true) */}
        {isOpen && (
          <div className="md:hidden">
            {/* Backdrop */}
            <button
              aria-label="Close menu backdrop"
              onClick={closeMenu}
              className="fixed inset-0 bg-foreground/20"
            />

            {/* Drawer */}
            <div
              className="fixed right-0 top-0 h-[100dvh] w-[85%] max-w-sm border-l border-border bg-background/95 backdrop-blur-md shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between px-4 py-4 border-b border-border">
                <span className="text-sm font-semibold text-primary tracking-wide">
                  MENU
                </span>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-3 py-2 text-foreground hover:bg-surface-2 transition"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="px-4 py-5 space-y-2">
                <Link
                  href="/about"
                  onClick={closeMenu}
                  className="block rounded-2xl border border-border bg-surface px-4 py-3 text-foreground hover:bg-surface-2 transition"
                >
                  Learn more
                </Link>

                <Link
                  href="/list"
                  onClick={closeMenu}
                  className="block rounded-2xl border border-border bg-surface px-4 py-3 text-foreground hover:bg-surface-2 transition"
                >
                  Explore List
                </Link>

                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="mt-3 block text-center rounded-2xl bg-accent px-4 py-3 text-background font-semibold hover:bg-accent-2 transition"
                >
                  Login
                </Link>

                <p className="pt-4 text-xs text-muted">
                  Tip: Press <span className="font-semibold">Esc</span> to
                  close.
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
