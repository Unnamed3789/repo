"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import FadeIn from "@/components/motion/FadeIn";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    console.log({ name, email, phone, password, confirmPassword });
    router.push(`/`);
  }

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-md px-8">
        <FadeIn>
          <p className="mb-3 text-xs tracking-widest text-accent-gold uppercase">
            JOIN US
          </p>
          <h1 className="mb-10 text-4xl font-light font-display text-primary">
            Join us and start planning your Mongolian adventure.
          </h1>
        </FadeIn>

        <FadeIn delay={0.05}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={cn(
                "w-full rounded-card bg-card px-5 py-4 text-sm font-body text-primary",
                "placeholder:text-muted outline-none ring-0",
                "focus:ring-2 focus:ring-[var(--color-primary)]/10"
              )}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={cn(
                "w-full rounded-card bg-card px-5 py-4 text-sm font-body text-primary",
                "placeholder:text-muted outline-none ring-0",
                "focus:ring-2 focus:ring-[var(--color-primary)]/10"
              )}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={cn(
                "w-full rounded-card bg-card px-5 py-4 text-sm font-body text-primary",
                "placeholder:text-muted outline-none ring-0",
                "focus:ring-2 focus:ring-[var(--color-primary)]/10"
              )}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={cn(
                "w-full rounded-card bg-card px-5 py-4 text-sm font-body text-primary",
                "placeholder:text-muted outline-none ring-0",
                "focus:ring-2 focus:ring-[var(--color-primary)]/10"
              )}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className={cn(
                "w-full rounded-card bg-card px-5 py-4 text-sm font-body text-primary",
                "placeholder:text-muted outline-none ring-0",
                "focus:ring-2 focus:ring-[var(--color-primary)]/10"
              )}
            />
            <button
              type="submit"
              className="w-full rounded-pill bg-[#1F56A7] px-8 py-4 text-sm font-body text-white transition hover:opacity-90"
            >
              Create Account
            </button>
          </form>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-8 text-center text-sm font-body text-secondary">
            Already have an account? Sign In{" "}
            <Link
              href="/login"
              className="font-medium text-accent-gold underline underline-offset-2"
            >
              Sign In
            </Link>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
