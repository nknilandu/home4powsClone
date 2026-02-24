"use client";

import React from "react";
import { User, Lock, Mail, Image as ImageIcon } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import Image from "next/image";
import registerbg from "../../assets/loginbg3.png";

import Link from "next/link";
import Logo from "@/app/components/shared/Logo";

const Register = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex justify-center p-5 flex-col items-start">
      {/* Top Left Logo */}
      <div className="-mt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-bold text-xl tracking-tight"
          aria-label="Go to Home"
        >
          <Logo height={60} width={60} size="2xl" />
        </Link>
      </div>

      {/* Main Wrapper */}
      <div className="w-full h-fit max-w-5xl mx-auto rounded-[2rem] border border-border bg-background/80 backdrop-blur-md shadow-[0_25px_70px_-45px_rgba(0,0,0,0.5)] overflow-hidden">
        <div className="p-5 sm:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* LEFT IMAGE */}
            <div className="hidden lg:block lg:w-1/2">
              <div className="relative h-[560px] w-full overflow-hidden rounded-2xl border border-border bg-border/10">
                <Image
                  src={registerbg}
                  alt="Register background"
                  fill
                  priority
                  className="object-cover"
                />

                {/* subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-background/10 via-transparent to-background/30" />

                {/* optional message */}
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-border bg-background/55 backdrop-blur-md p-4">
                  <p className="text-sm font-semibold text-foreground">
                    Create your Home4Paws account
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Save pets, request adoption, and track your journey.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="w-full lg:w-1/2">
              <div className="w-full max-w-md mx-auto">
                {/* Heading */}
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mt-10 lg:mt-2">
                    Create Account
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Join the family and start adopting responsibly
                  </p>
                </div>

                {/* Form */}
                <form className="mt-8 space-y-5">
                  <Field label="Full name" icon={<User className="h-5 w-5" />}>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  <Field label="Email" icon={<Mail className="h-5 w-5" />}>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  <Field
                    label="Photo URL (optional)"
                    icon={<ImageIcon className="h-5 w-5" />}
                  >
                    <input
                      type="url"
                      placeholder="https://..."
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  <Field label="Password" icon={<Lock className="h-5 w-5" />}>
                    <input
                      type="password"
                      placeholder="Create a password"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  <Field
                    label="Confirm password"
                    icon={<Lock className="h-5 w-5" />}
                  >
                    <input
                      type="password"
                      placeholder="Confirm your password"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  {/* Terms */}
                  <label className="flex items-start gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 accent-[var(--accent)]"
                    />
                    <span className="leading-relaxed">
                      I agree to the{" "}
                      <span className="font-semibold text-foreground">
                        Terms
                      </span>{" "}
                      and{" "}
                      <span className="font-semibold text-foreground">
                        Privacy Policy
                      </span>
                      .
                    </span>
                  </label>

                  {/* Register button */}
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-accent px-5 py-3 font-bold tracking-wide text-background transition hover:bg-accent-2 active:scale-[0.98]"
                  >
                    CREATE ACCOUNT
                  </button>

                  {/* Divider */}
                  <div className="flex items-center">
                    <div className="h-px flex-1 bg-border" />
                    <span className="mx-3 text-xs font-semibold uppercase text-muted">
                      or
                    </span>
                    <div className="h-px flex-1 bg-border" />
                  </div>

                  {/* Google */}
                  <button
                    type="button"
                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-surface-2"
                  >
                    <FaGoogle className="h-5 w-5 text-accent" />
                    Continue with Google
                  </button>
                </form>

                {/* Switch */}
                <p className="mt-6 text-center text-sm text-muted">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-primary hover:underline"
                  >
                    Sign in
                  </Link>
                </p>

                {/* mobile image preview */}
                <div className="lg:hidden mt-6 overflow-hidden rounded-2xl border border-border bg-surface">
                  <div className="relative h-44 w-full">
                    <Image
                      src={registerbg}
                      alt="Register background"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* footer */}
          <p className="mt-8 text-center text-xs text-muted">
            Home4Paws | © all rights reserved
          </p>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, icon, children }) => {
  return (
    <div className="group">
      <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2 group-focus-within:text-primary transition">
        {label}
      </label>

      <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 transition group-focus-within:border-primary/60 group-focus-within:bg-surface-2">
        <span className="text-muted group-focus-within:text-primary transition">
          {icon}
        </span>
        {children}
      </div>
    </div>
  );
};

export default Register;
