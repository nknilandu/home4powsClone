"use client";

import React from "react";
import { User, Lock } from "lucide-react";
import { FaGoogle } from "react-icons/fa";
import Image from "next/image";
import loginbg from "../../assets/loginbg3.png";
import Logo from "../shared/Logo";
import Link from "next/link";

const Login = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden  flex justify-center  p-5   flex-col items-start">
      {/* Left Side */}
      <div className="-mt-6">
        <Link
          href="/"
          className=" inline-flex items-center gap-2 font-bold text-xl tracking-tight "
          aria-label="Go to Home "
        >
          <Logo height={60} width={60} size="2xl" />
        </Link>
      </div>

      {/* ================= RIGHT SIDE (Form Section) ================= */}
      <div className="w-full h-fit max-w-5xl mx-auto rounded-[2rem] border border-border bg-background/80 backdrop-blur-md shadow-[0_25px_70px_-45px_rgba(0,0,0,0.5)] overflow-hidden">
        {/* content padding responsive */}
        <div className="p-5 sm:p-8">
          {/* layout: column on mobile, row on lg */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* LEFT IMAGE (hidden on mobile, shown on lg) */}
            <div className="hidden lg:block lg:w-1/2">
              <div className="relative h-[520px] w-full overflow-hidden rounded-2xl border border-border bg-border/10">
                <Image
                  src={loginbg}
                  alt="Adoption background"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="w-full lg:w-1/2">
              <div className="w-full max-w-md mx-auto">
                {/* Heading */}
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mt-10 lg:mt-2">
                    Sign In
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Access your account to continue
                  </p>
                </div>

                {/* Form */}
                <form className="mt-8 space-y-6">
                  <Field label="Username" icon={<User className="h-5 w-5" />}>
                    <input
                      type="text"
                      placeholder="Enter your username"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  <Field label="Password" icon={<Lock className="h-5 w-5" />}>
                    <input
                      type="password"
                      placeholder="Enter your password"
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

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-accent px-5 py-3 font-bold tracking-wide text-background transition hover:bg-accent-2 active:scale-[0.98]"
                  >
                    LOGIN
                  </button>

                  <div className="flex items-center">
                    <div className="h-px flex-1 bg-border" />
                    <span className="mx-3 text-xs font-semibold uppercase text-muted">
                      or
                    </span>
                    <div className="h-px flex-1 bg-border" />
                  </div>

                  <button
                    type="button"
                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-surface-2"
                  >
                    <FaGoogle className="h-5 w-5 text-accent" />
                    Sign in with Google
                  </button>
                </form>

                <p className="mt-6 text-center text-sm text-muted">
                  Don’t have an account?{" "}
                  <Link href="/register">
                    <span className="cursor-pointer font-semibold text-primary hover:underline">
                      Sign up
                    </span>
                  </Link>
                </p>

                {/* mobile image preview */}
                <div className="lg:hidden mt-6 overflow-hidden rounded-2xl border border-border bg-surface">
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

          {/* footer */}
          <p className="mt-8 text-center text-xs text-muted">
            Home4Pows | @ all copyright reserved
          </p>
        </div>
      </div>
    </div>
    // </div>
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
