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
  return <footer className="relative overflow-hidden">
      {/* Subtle background overlay for depth */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-16">
        {/* Main Footer Content - Glass Card Style */}

        <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-10 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Logo & Title */}
            <div className="flex flex-col items-center md:items-start">
                  {/* logo */}
                  
                  <Logo height={120} width={120} size='xl'></Logo>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white text-xl font-bold mb-6">Contact Us</h3>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-center gap-3 hover:text-primary cursor-pointer transition">
                  <IoMdCall className="text-xl" /> 0421-99658
                </li>

                {/* amder web email */}

                <li className="flex items-center gap-3 hover:text-primary cursor-pointer transition">
                  <SiGmail className="text-xl" /> petadd2.web@gmail.com 
                </li>          
                <li className="flex items-center gap-3 hover:text-primary cursor-pointer transition">
                  <IoLocationSharp className="text-xl" />
                  Dhaka, Bangladesh
                </li>
              </ul>
            </div>

            {/* Useful Links */}
            <div>
              <h3 className="text-white text-xl font-bold mb-6">
                Useful Links
              </h3>
              <ul className="space-y-4 text-white/80">
                <Link href="/about">
                  <li className="hover:text-primary cursor-pointer transition">
                    About Us
                  </li>
                </Link>
                <Link href="/all-contest">
                  {" "}
                  <li className="hover:text-primary cursor-pointer transition">
                    Explore list
                  </li>
                </Link>
                <Link href="/policy">
                  <li className="hover:text-primary cursor-pointer transition">
                    Privacy Policy
                  </li>
                </Link>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-white text-xl font-bold mb-6">
                Social Contact
              </h3>
              <ul className="text-white flex flex-col  gap-2">
                <a
                  target="_blank" // ← নতুন ট্যাবে খুলবে
                  rel="noopener noreferrer"
                  href= "https://www.facebook.com/prithom.roy.94"
                >
                  <li className="flex items-center gap-2 hover:underline cursor-pointer">
                    <FaFacebook />
                    Facebook
                  </li>
                </a>

                <a
                  target="_blank" // ← নতুন ট্যাবে খুলবে
                  rel="noopener noreferrer"
                  href="https://www.instagram.com/_pritom__roy_/"
                >
                  <li className="flex items-center gap-2 hover:underline cursor-pointer">
                    <FaInstagram />
                    Instagram
                  </li>
                </a>

                <a
                  target="_blank" // ← নতুন ট্যাবে খুলবে
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/pritom-roy-jess/"
                >
                  <li className="flex items-center gap-2 hover:underline cursor-pointer">
                    <FaLinkedin />
                    Linkedin
                  </li>
                </a>

                {/* <li className="flex items-center gap-2 hover:underline cursor-pointer">
              twitter
             
            </li>
            <li className="flex items-center gap-2 hover:underline cursor-pointer">
              <FaWhatsappSquare />
              Whatsapp
            </li> */}
              </ul>
            </div>
          </div>

          {/* Description */}
          <div className="mt-16 text-center">
            <p className="text-white/70 text-lg max-w-4xl mx-auto leading-relaxed">
              Pet Buddy – Your ultimate platform for pet adoption and care. Find your forever friend, connect with local shelters, and give a homeless pet a second chance at life. Built for animal lovers, by animal lovers
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-10 text-white/60 text-sm">
          <p>Home4Paws © 2026 Contest Hub. All rights reserved.</p>
        </div>
      </div>

      {/* Decorative blurred orbs for extra depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-70 h-70 bg-gold/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-70 bg-gold/20 rounded-full blur-3xl animate-pulse"></div>
      </div>
    </footer>;
};

export default Footer;
