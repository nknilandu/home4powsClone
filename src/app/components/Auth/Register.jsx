"use client";

import React, { useMemo, useState } from "react";
import {
  User,
  Lock,
  Mail,
  Calendar,
  Building2,
  Image as ImageIcon,
} from "lucide-react";
import Image from "next/image";
import loginbg from "../../assets/loginbg3.png";
import Logo from "../shared/Logo";
import Link from "next/link";
import { FaGoogle } from "react-icons/fa6";

const Register = () => {
  const [role, setRole] = useState("user"); // "user" | "agency"

  const [form, setForm] = useState({
    username: "",
    fullName: "",
    companyName: "",
    dob: "",
    email: "",
    password: "",
    profileFile: null,
  });

  const [previewUrl, setPreviewUrl] = useState("");

  const isAgency = role === "agency";

  const requiredFields = useMemo(() => {
    return isAgency
      ? ["fullName", "companyName", "dob", "email", "password", "profileFile"]
      : ["username", "dob", "email", "password", "profileFile"];
  }, [isAgency]);

  const setValue = (key, value) => setForm((p) => ({ ...p, [key]: value }));

  const handleFile = (file) => {
    setValue("profileFile", file);
    if (!file) {
      setPreviewUrl("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const validate = () => {
    for (const k of requiredFields) {
      const v = form[k];
      if (k === "profileFile") {
        if (!v) return "Profile image is required.";
      } else {
        if (!String(v || "").trim()) return `${labelOf(k)} is required.`;
      }
    }
    // basic password sanity
    if (form.password.length < 8)
      return "Password must be at least 8 characters.";
    // basic email sanity
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      return "Enter a valid email address.";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      alert(err);
      return;
    }

    // TODO: send to backend / firebase
    // payload structure:
    // role, dob, email, password, profileFile
    // + username OR (fullName + companyName)
    console.log("REGISTER PAYLOAD", { role, ...form });

    alert("Looks valid. Now wire it to your auth + DB.");
  };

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

      {/* Card */}
      <div className="w-full h-fit max-w-5xl mx-auto rounded-[2rem] border border-border bg-background/80 backdrop-blur-md shadow-[0_25px_70px_-45px_rgba(0,0,0,0.5)] overflow-hidden">
        <div className="p-5 sm:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* LEFT IMAGE */}
            <div className="hidden lg:block lg:w-1/2">
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border bg-border/10">
                <div className=" h-[520px] w-full flex items-center justify-center">
                  <Image
                    src={loginbg}
                    alt="Adoption background"
                    fill
                    priority
                    className="object-cover scale-70"
                  />
                  {/* =========== */}
                  <div className="absolute  inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

                  <div className="absolute bottom-10 left-8 right-8 text-white space-y-4">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight">
                      {role === "user"
                        ? "A Best Friend Is Waiting For You."
                        : "Expand Your Reach. Transform More Lives."}
                    </h2>

                    <p className="text-sm md:text-base text-white/90 leading-relaxed max-w-md">
                      {role === "user"
                        ? "Discover loving pets from trusted agencies. Experience a seamless adoption journey and bring home a companion who will change your life forever."
                        : "Showcase multiple pets, manage your listings effortlessly, and connect with responsible adopters who truly care."}
                    </p>

                    <div className="flex items-center gap-4 pt-2">
                      <span className="h-1 w-12 bg-accent rounded-full"></span>
                      <span className="text-xs uppercase tracking-widest text-white/70">
                        {role === "user"
                          ? "Adopt • Love • Belong"
                          : "Manage • Connect • Impact"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="w-full lg:w-1/2">
              <div className="w-full max-w-md mx-auto">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mt-10 lg:mt-2">
                    Create Account
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Choose your role and sign up
                  </p>
                </div>

                {/* ROLE SWITCH */}
                <div className="mt-6 grid grid-cols-2 rounded-xl border border-border bg-surface p-1">
                  <button
                    type="button"
                    onClick={() => setRole("user")}
                    className={`rounded-lg py-2 text-sm font-semibold transition ${
                      role === "user"
                        ? "bg-accent text-background"
                        : "text-foreground hover:bg-surface-2"
                    }`}
                  >
                    Normal User
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("agency")}
                    className={`rounded-lg py-2 text-sm font-semibold transition ${
                      role === "agency"
                        ? "bg-accent text-background"
                        : "text-foreground hover:bg-surface-2"
                    }`}
                  >
                    Donor Agency
                  </button>
                </div>

                <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
                  {/* ROLE-BASED FIELDS */}
                  {!isAgency ? (
                    <Field label="Username" icon={<User className="h-5 w-5" />}>
                      <input
                        value={form.username}
                        onChange={(e) => setValue("username", e.target.value)}
                        type="text"
                        placeholder="Enter your username"
                        className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                      />
                    </Field>
                  ) : (
                    <>
                      <Field
                        label="Your Name"
                        icon={<User className="h-5 w-5" />}
                      >
                        <input
                          value={form.fullName}
                          onChange={(e) => setValue("fullName", e.target.value)}
                          type="text"
                          placeholder="Enter your full name"
                          className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                        />
                      </Field>

                      <Field
                        label="Company Name"
                        icon={<Building2 className="h-5 w-5" />}
                      >
                        <input
                          value={form.companyName}
                          onChange={(e) =>
                            setValue("companyName", e.target.value)
                          }
                          type="text"
                          placeholder="Enter your agency/company name"
                          className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                        />
                      </Field>
                    </>
                  )}

                  {/* SHARED FIELDS */}
                  <Field
                    label="Date of Birth"
                    icon={<Calendar className="h-5 w-5" />}
                  >
                    <input
                      value={form.dob}
                      onChange={(e) => setValue("dob", e.target.value)}
                      type="date"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  <Field label="Email" icon={<Mail className="h-5 w-5" />}>
                    <input
                      value={form.email}
                      onChange={(e) => setValue("email", e.target.value)}
                      type="email"
                      placeholder="Enter your email"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  <Field label="Password" icon={<Lock className="h-5 w-5" />}>
                    <input
                      value={form.password}
                      onChange={(e) => setValue("password", e.target.value)}
                      type="password"
                      placeholder="Create a password (min 8 chars)"
                      className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted/70"
                    />
                  </Field>

                  {/* PROFILE UPLOAD */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-muted">
                      Upload Profile Photo
                    </label>

                    <div className="flex items-center gap-3">
                      <label className="flex-1 cursor-pointer rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground hover:bg-surface-2 transition">
                        <div className="flex items-center gap-2">
                          <ImageIcon className="h-5 w-5 text-muted" />
                          <span>
                            {form.profileFile
                              ? form.profileFile.name
                              : "Choose image"}
                          </span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFile(e.target.files?.[0] || null)
                          }
                        />
                      </label>

                      <div className="h-12 w-12 overflow-hidden rounded-xl border border-border bg-surface">
                        {previewUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={previewUrl}
                            alt="preview"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-xs text-muted">
                            N/A
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-accent px-5 py-3 font-bold tracking-wide text-background transition hover:bg-accent-2 active:scale-[0.98]"
                  >
                    CREATE ACCOUNT
                  </button>
                </form>

                <div className="flex items-center my-5">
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
                      src={loginbg}
                      alt="Register background"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-muted">
            Home4Pows | @ all copyright reserved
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

const labelOf = (k) => {
  const map = {
    username: "Username",
    fullName: "Your Name",
    companyName: "Company Name",
    dob: "Date of Birth",
    email: "Email",
    password: "Password",
    profileFile: "Profile Photo",
  };
  return map[k] || k;
};

export default Register;
