import Link from "next/link";
import React from "react";
import { IoMdCall } from "react-icons/io";
import { SiGmail } from "react-icons/si";
import { IoLocationSharp } from "react-icons/io5";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import Logo from "./Logo";

const Footer = () => {
  return (
<footer className="relative overflow-hidden border-t border-border bg-background/80 backdrop-blur-md">
  <div className="max-w-7xl mx-auto px-6 py-16">

    {/* Main Card */}
    <div className="bg-surface/70 backdrop-blur-xl border border-border rounded-3xl shadow-2xl p-10 md:p-12">
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Logo */}
        <div className="flex flex-col items-center md:items-start">
          <Logo height={110} width={110} size="xl" />
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-foreground text-xl font-bold mb-6">
            Contact Us
          </h3>

          <ul className="space-y-4 text-muted">
            <li className="flex items-center gap-3 hover:text-primary cursor-pointer transition">
              <IoMdCall className="text-lg" />
              0421-99658
            </li>

            <li className="flex items-center gap-3 hover:text-primary cursor-pointer transition">
              <SiGmail className="text-lg" />
              petadd2.web@gmail.com
            </li>

            <li className="flex items-center gap-3 hover:text-primary cursor-pointer transition">
              <IoLocationSharp className="text-lg" />
              Dhaka, Bangladesh
            </li>
          </ul>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-foreground text-xl font-bold mb-6">
            Useful Links
          </h3>

          <ul className="space-y-4 text-muted">
            <Link href="/about">
              <li className="hover:text-primary transition cursor-pointer">
                About Us
              </li>
            </Link>

            <Link href="/all-contest">
              <li className="hover:text-primary transition cursor-pointer">
                Explore List
              </li>
            </Link>

            <Link href="/policy">
              <li className="hover:text-primary transition cursor-pointer">
                Privacy Policy
              </li>
            </Link>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-foreground text-xl font-bold mb-6">
            Social Contact
          </h3>

          <ul className="flex flex-col gap-4 text-muted">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.google.com/"
              className="flex items-center gap-3 hover:text-primary transition"
            >
              <FaFacebook className="text-lg" />
              Facebook
            </a>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.google.com/"
              className="flex items-center gap-3 hover:text-primary transition"
            >
              <FaInstagram className="text-lg" />
              Instagram
            </a>

            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.google.com/"
              className="flex items-center gap-3 hover:text-primary transition"
            >
              <FaLinkedin className="text-lg" />
              Linkedin
            </a>
          </ul>
        </div>
      </div>

      {/* Description */}
      <div className="mt-16 text-center">
        <p className="text-muted max-w-4xl mx-auto leading-relaxed">
          Pet Buddy – Your ultimate platform for pet adoption and care.
          Find your forever friend, connect with local shelters,
          and give a homeless pet a second chance at life.
        </p>
      </div>
    </div>

    {/* Copyright */}
    <div className="text-center mt-10 text-sm text-muted">
      Home4Paws © 2026 Contest Hub. All rights reserved.
    </div>
  </div>

  {/* Soft Decorative Orbs (Theme Based) */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-10 left-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-10 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
  </div>
</footer>

  );
};

export default Footer;
