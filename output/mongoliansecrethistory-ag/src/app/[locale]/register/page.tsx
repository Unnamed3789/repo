"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import FadeIn from "@/components/motion/FadeIn";

export default function RegisterPage() {
  const t = useTranslations("register");
  const locale = useLocale();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    console.log({ name, email, phone, password, confirmPassword });
    router.push(`/${locale}`);
  }

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-md px-8">
        <FadeIn>
          <p className="mb-3 text-xs tracking-widest text-accent-gold uppercase">
            JOIN US
          </p>
          <h1 className="mb-10 text-4xl font-light font-display text-primary">
            {t("subtitle")}
          </h1>
        </FadeIn>

        <FadeIn delay={0.05}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input
              type="text"
              placeholder={t("namePlaceholder")}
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
              placeholder={t("emailPlaceholder")}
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
              placeholder={t("phonePlaceholder")}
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
              placeholder={t("passwordPlaceholder")}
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
              placeholder={t("confirmPasswordPlaceholder")}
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
              className="w-full rounded-pill bg-[#c084fc] px-8 py-4 text-sm font-body text-black transition hover:opacity-90"
            >
              {t("createAccount")}
            </button>
          </form>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-8 text-center text-sm font-body text-secondary">
            {t("loginLink")}{" "}
            <Link
              href={`/${locale}/login`}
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

