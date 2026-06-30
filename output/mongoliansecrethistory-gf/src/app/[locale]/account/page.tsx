"use client";

import { useTranslations } from "next-intl";
import { useAuth } from "@/lib/auth/AuthContext";
import RequireAuth from "@/lib/auth/RequireAuth";
import { cn } from "@/lib/utils";
import FadeIn from "@/components/motion/FadeIn";
import EmptyState from "@/components/common/EmptyState";
import { Calendar, LogOut, Settings } from "lucide-react";

function AccountContent() {
  const t = useTranslations("account");
  const { user, logout } = useAuth();

  return (
    <section className="bg-canvas py-24">
      <div className="mx-auto max-w-3xl px-8">
        <FadeIn>
          <p className="mb-3 text-xs tracking-widest text-accent-gold uppercase">
            {t("title")}
          </p>
          <h1 className="mb-12 text-4xl font-light font-display text-primary">
            {t("title")}
          </h1>
        </FadeIn>

        <div className="flex flex-col gap-8">
          <FadeIn>
            <div className="rounded-card bg-card p-8">
              <h2 className="mb-6 text-2xl font-light font-display text-primary">
                Profile
              </h2>
              <div className="flex flex-col gap-3 font-body text-secondary">
                <div className="flex items-center gap-2">
                  <span className="w-20 text-sm text-muted">Name</span>
                  <span className="text-sm text-primary">
                    {user?.firstName ?? user?.email ?? "—"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-sm text-muted">Email</span>
                  <span className="text-sm text-primary">
                    {user?.email ?? "—"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-20 text-sm text-muted">Phone</span>
                  <span className="text-sm text-primary">
                    {user?.phone ?? "—"}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <div className="rounded-card bg-card p-8">
              <div className="mb-6 flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted" />
                <h2 className="text-2xl font-light font-display text-primary">
                  Your Bookings
                </h2>
              </div>
              <EmptyState
                title="No bookings yet"
                description="Start planning your Mongolian adventure to see your bookings here."
                icon={<Calendar className="h-5 w-5" />}
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="rounded-card bg-card p-8">
              <div className="mb-6 flex items-center gap-3">
                <Settings className="h-5 w-5 text-muted" />
                <h2 className="text-2xl font-light font-display text-primary">
                  Account Settings
                </h2>
              </div>
              <p className="mb-4 font-body text-sm text-secondary">
                Manage your password, notification preferences, and linked
                accounts.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  className={cn(
                    "w-full rounded-card bg-surface px-5 py-4 text-left",
                    "text-sm font-body text-primary transition hover:bg-[var(--color-border)]"
                  )}
                >
                  Change Password
                </button>
                <button
                  type="button"
                  className={cn(
                    "w-full rounded-card bg-surface px-5 py-4 text-left",
                    "text-sm font-body text-primary transition hover:bg-[var(--color-border)]"
                  )}
                >
                  Notification Preferences
                </button>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <button
              type="button"
              onClick={logout}
              className={cn(
                "flex w-full items-center justify-center gap-3 rounded-pill bg-[#7ecfff]",
                "px-8 py-4 text-sm font-body text-black transition hover:opacity-90"
              )}
            >
              <LogOut className="h-4 w-4" />
              {t("logout")}
            </button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export default function AccountPage() {
  return (
    <RequireAuth>
      <AccountContent />
    </RequireAuth>
  );
}

