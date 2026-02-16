import Link from "next/link";
import React from "react";
import { IoMdCall } from "react-icons/io";
import { SiGmail } from "react-icons/si";
import { IoLocationSharp } from "react-icons/io5";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden">
      {/* background accents (same vibe as Newsletter) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* glass wrapper */}
        <div className="rounded-3xl border border-border bg-background/70 backdrop-blur-md shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] overflow-hidden">
          {/* top strip */}
          {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-border px-4 sm:px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-border bg-surface px-3 py-2 text-primary font-semibold text-sm">
                HOME4PAWS
              </div>
              <p className="text-sm text-muted">
                Ethical adoption • Verified listings • Community-first
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Support shelters & adopters
            </span>
          </div> */}

          {/* main content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 p-4 sm:p-8 lg:p-10">
            {/* Logo / about */}
            <div className="min-w-0">
              <div className=" items-center gap-3">
                <Logo height={56} width={56} size="xl" />

                <div className="min-w-0"></div>
              </div>

              <p className="mt-4 text-sm text-muted leading-relaxed">
                Find your forever friend, connect with shelters, and make the
                adoption journey organized and transparent.
              </p>

              {/* mini badges */}
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge text="SEO-friendly listings" />
                <Badge text="Fast browsing" />
                <Badge text="Verified pets" />
              </div>
            </div>

            {/* Contact */}
            <div className="min-w-0">
              <h3 className="text-foreground font-semibold text-lg">
                Contact Us
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-center gap-3 text-muted hover:text-primary transition">
                  <span className="rounded-xl border border-border bg-surface p-2 text-primary">
                    <IoMdCall />
                  </span>
                  <span className="break-words">0421-99658</span>
                </li>

                <li className="flex items-center gap-3 text-muted hover:text-primary transition">
                  <span className="rounded-xl border border-border bg-surface p-2 text-primary">
                    <SiGmail />
                  </span>
                  <span className="break-words">petadd2.web@gmail.com</span>
                </li>

                <li className="flex items-center gap-3 text-muted hover:text-primary transition">
                  <span className="rounded-xl border border-border bg-surface p-2 text-primary">
                    <IoLocationSharp />
                  </span>
                  <span className="break-words">Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>

            {/* Useful links */}
            <div className="min-w-0">
              <h3 className="text-foreground font-semibold text-lg">
                Useful Links
              </h3>

              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link
                    href="/about"
                    className="text-muted hover:text-primary transition"
                  >
                    About Us
                  </Link>
                </li>

                <li>
                  <Link
                    href="/list"
                    className="text-muted hover:text-primary transition"
                  >
                    Explore List
                  </Link>
                </li>

                <li>
                  <Link
                    href="/policy"
                    className="text-muted hover:text-primary transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div className="min-w-0">
              <h3 className="text-foreground font-semibold text-lg">
                Social Contact
              </h3>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <SocialIcon
                  href="https://www.facebook.com/prithom.roy.94"
                  label="Facebook"
                >
                  <FaFacebook />
                </SocialIcon>

                <SocialIcon
                  href="https://www.instagram.com/_pritom__roy_/"
                  label="Instagram"
                >
                  <FaInstagram />
                </SocialIcon>

                <SocialIcon
                  href="https://www.linkedin.com/in/pritom-roy-jess/"
                  label="LinkedIn"
                >
                  <FaLinkedin />
                </SocialIcon>
              </div>

              <p className="mt-4 text-sm text-muted leading-relaxed">
                Follow for adoption updates, rescue stories, and community
                events.
              </p>
            </div>
          </div>

          {/* bottom bar */}
          <div className="border-t border-border px-4 sm:px-6 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-xs text-muted">
                © 2026 Home4Paws. All rights reserved.
              </p>
              <p className="text-xs text-muted">
                Built with{" "}
                <span className="text-accent font-semibold">Next.js</span> for
                speed & SEO.
              </p>
            </div>
          </div>

          {/* bottom soft highlight */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-gradient-to-t from-accent/10 to-transparent" />
        </div>
      </div>
    </footer>
  );
};

const Badge = ({ text }) => (
  <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-gold" />
    {text}
  </span>
);

const SocialIcon = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="inline-flex items-center justify-center rounded-2xl border border-border bg-surface p-3 text-primary hover:bg-surface-2 hover:text-accent transition"
  >
    <span className="text-xl">{children}</span>
  </a>
);

export default Footer;
