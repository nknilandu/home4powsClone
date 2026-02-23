"use client";

import React from "react";
import { User, Lock } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import Image from "next/image";
import loginbg from "../../assets/loginbg.png";
import Logo from "../shared/Logo";
import Link from "next/link";

const Login = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <Link
        href="/"
        className="absolute left-4 top-0 z-20 inline-flex items-center gap-2 font-bold text-xl tracking-tight"
        aria-label="Go to Home"
      >
        <Logo height={60} width={60} size="2xl" />
      </Link>

      {/* ===== Main Grid (Full height) ===== */}
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* ================= LEFT SIDE (Image Section) ================= */}
        <div className="relative hidden lg:block">
          {/* Background Image */}
          <Image
            src={loginbg}
            alt="Adoption background"
            fill
            priority
            className="object-cover"
          />

          {/* ✅ Soft overlay for contrast (optional) */}
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* ================= RIGHT SIDE (Form Section) ================= */}
        <div className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <div className="rounded-[2rem] border border-border bg-background/80 backdrop-blur-md shadow-[0_25px_70px_-45px_rgba(0,0,0,0.5)] p-8">
              {/* Heading */}
              <div className="text-center">
                <h2 className="text-3xl font-bold text-foreground">Sign In</h2>
                <p className="text-sm text-muted mt-2">
                  Access your account to continue
                </p>
              </div>

              {/* Form */}
              <form className="mt-8 space-y-6">
                {/* Username */}
                <Field label="Username" icon={<User className="h-5 w-5" />}>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                  />
                </Field>

                {/* Password */}
                <Field label="Password" icon={<Lock className="h-5 w-5" />}>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                  />
                </Field>

                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-xs font-semibold text-muted hover:text-primary transition"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-accent px-5 py-3 text-background font-bold tracking-wide hover:bg-accent-2 transition active:scale-[0.98]"
                >
                  LOGIN
                </button>

                {/* Divider */}
                <div className="flex items-center">
                  <div className="flex-1 h-px bg-border" />
                  <span className="mx-3 text-xs uppercase text-muted font-semibold">
                    or
                  </span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                {/* Google Button */}
                <button
                  type="button"
                  className="w-full rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground flex items-center justify-center gap-3 hover:border-primary/50 hover:bg-surface-2 transition"
                >
                  <FaGoogle className="h-5 w-5 text-accent" />
                  Sign in with Google
                </button>
              </form>

              {/* Footer Text */}
              <p className="text-center mt-6 text-sm text-muted">
                Don’t have an account?{" "}
                <span className="text-primary font-semibold cursor-pointer hover:underline">
                  Sign up
                </span>
              </p>
            </div>

            {/* ✅ On mobile, show small image preview (optional) */}
            <div className="lg:hidden mt-6 rounded-2xl overflow-hidden border border-border bg-surface">
              <div className="relative h-44 w-full">
                <Image
                  src={loginbg}
                  alt="Login background"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= Input Field Component ================= */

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

export default Login;
