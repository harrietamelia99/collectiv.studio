"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { TurnstileWidget } from "@/components/forms/TurnstileWidget";
import { ctaButtonClasses } from "@/components/ui/Button";
import { useFormStartedAt } from "@/hooks/useFormStartedAt";
import { turnstileRequiredOnClient } from "@/lib/turnstile-public";

/** New key per campaign so visitors who closed the last popup still see this one. */
const STORAGE_KEY = "cc-launch-signup-dismissed-jan-2027";
/** Featured recent work. Shown at its natural 1012x744 ratio so it is never cropped. */
const MODAL_IMAGE = {
  src: "/images/popup-studio-333.jpg",
  alt: "Studio 333 reformer pilates website designed by Collectiv. Studio, shown on a laptop",
  caption: "Recent work: Studio 333",
};
/** Popup stops showing automatically after this date (end of the January 2027 booking campaign). */
const CAMPAIGN_ENDS_AT = new Date("2027-01-31T23:59:59Z");

export function LaunchSignupModal() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [thanks, setThanks] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const formStartedAt = useFormStartedAt();
  const turnstileRequired = turnstileRequiredOnClient();

  useEffect(() => {
    let cancelled = false;
    if (pathname !== "/") return;

    /** Preview / QA: `/?launchModal=1` or `/?showLaunch=1` bypasses “already dismissed”. */
    const forceShow =
      searchParams.get("launchModal") === "1" ||
      searchParams.get("showLaunch") === "1";

    if (!forceShow && Date.now() > CAMPAIGN_ENDS_AT.getTime()) return;

    if (!forceShow) {
      try {
        if (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY)) {
          return;
        }
      } catch {
        return;
      }
    }

    const delay = forceShow ? 200 : reduceMotion ? 0 : 700;
    const t = window.setTimeout(() => {
      if (!cancelled) setOpen(true);
    }, delay);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [pathname, reduceMotion, searchParams]);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  useEffect(() => {
    if (!open || thanks) return;
    const el = panelRef.current?.querySelector<HTMLElement>(
      "#launch-signup-name, input[type=\"email\"], button[type=\"submit\"]",
    );
    window.setTimeout(() => el?.focus(), reduceMotion ? 0 : 100);
  }, [open, thanks, reduceMotion]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (turnstileRequired && !turnstileToken) {
      setError("Please complete the security check.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/launch-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          honeypot: (e.currentTarget as HTMLFormElement).querySelector<HTMLInputElement>(
            "#launch-signup-trap",
          )?.value,
          websiteTrap: (e.currentTarget as HTMLFormElement).querySelector<HTMLInputElement>(
            "#launch-signup-website-trap",
          )?.value,
          confirmEmailTrap: (e.currentTarget as HTMLFormElement).querySelector<HTMLInputElement>(
            "#launch-signup-confirm-email-trap",
          )?.value,
          formStartedAt,
          turnstileToken: turnstileToken || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(typeof data.error === "string" ? data.error : "Something went wrong.");
        setBusy(false);
        return;
      }
      setThanks(true);
      setBusy(false);
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* ignore */
      }
      window.setTimeout(() => setOpen(false), 2400);
    } catch {
      setError("Network error. Please try again.");
      setBusy(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[10100] flex items-end justify-center p-0 sm:items-center sm:p-5 md:p-8"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-burgundy/50 backdrop-blur-[3px] transition-opacity duration-300 ease-smooth"
        aria-label="Close announcement"
        onClick={dismiss}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[96dvh] w-full max-w-[980px] flex-col overflow-y-auto md:overflow-hidden rounded-none border border-burgundy/12 bg-cream shadow-[0_24px_80px_rgba(37,13,24,0.35)] md:flex-row"
      >
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-none border border-burgundy/25 bg-cream/95 text-burgundy shadow-sm transition-colors hover:border-burgundy/40 hover:bg-cream md:right-4 md:top-4"
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="flex w-full shrink-0 flex-col bg-burgundy md:w-[50%]">
          <div className="relative aspect-[1012/744] w-full overflow-hidden">
            <Image
              src={MODAL_IMAGE.src}
              alt={MODAL_IMAGE.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 490px"
              priority
            />
          </div>
          <div className="hidden flex-1 flex-col justify-between gap-8 px-8 py-8 text-cream md:flex lg:px-10">
            <p className="font-body text-[10px] uppercase tracking-[0.14em] text-cream/65">
              {MODAL_IMAGE.caption}
            </p>
            <dl className="grid grid-cols-3 gap-4 border-t border-cream/15 pt-6">
              {[
                { value: "6+", label: "years experience" },
                { value: "50+", label: "happy clients" },
                { value: "9,000+", label: "designs created" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-none tracking-[-0.03em] text-cream">
                    {stat.value}
                  </dd>
                  <dd className="mt-2 font-body text-[10px] uppercase leading-snug tracking-[0.1em] text-cream/60">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col justify-center px-6 pb-8 pt-6 text-left sm:px-8 sm:pb-10 sm:pt-7 md:px-10 md:py-10 lg:px-12 lg:py-12">
          {thanks ? (
            <p className="font-display text-center text-[clamp(1.35rem,3.5vw,1.85rem)] font-normal leading-snug tracking-[-0.03em] text-burgundy">
              You&apos;re on the list. We&apos;ll be in touch to lock in your January slot.
            </p>
          ) : (
            <>
              <p className="inline-flex w-fit items-center gap-2 rounded-[var(--cc-pill-radius)] bg-burgundy px-3.5 py-1.5 font-body text-[10px] font-medium uppercase tracking-[0.14em] text-cream">
                <span className="relative flex h-1.5 w-1.5" aria-hidden>
                  {!reduceMotion ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cream/70" />
                  ) : null}
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cream" />
                </span>
                New year, new brand
              </p>
              <h2
                id={titleId}
                className="cc-no-heading-hover mt-5 pr-10 font-display text-[clamp(2rem,5vw,3rem)] font-normal tracking-[-0.035em] text-burgundy md:pr-6"
              >
                <span className="block leading-[1.05] md:hidden">
                  Book your <em>January</em> slot
                </span>
                <span className="hidden md:block">
                  <span className="block leading-[1.02]">Book your</span>
                  <span className="block leading-[1.02]">
                    <em>January</em> slot
                  </span>
                </span>
              </h2>
              <p className="mt-4 max-w-md font-body text-[13px] font-normal leading-relaxed tracking-[0.01em] text-burgundy/75 sm:text-[14px] md:mt-5">
                Start 2027 with a brand, website and socials that finally feel like you. We only take
                on a handful of projects a month, so save your space before January fills up.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Services included">
                {["Branding", "Websites", "Social media"].map((label) => (
                  <li
                    key={label}
                    className="rounded-[var(--cc-pill-radius)] border border-burgundy/25 bg-white/70 px-3 py-1 font-body text-[10px] uppercase tracking-[0.12em] text-burgundy"
                  >
                    {label}
                  </li>
                ))}
              </ul>

              <form
                className="mt-6 flex w-full max-w-md flex-col gap-3 sm:mt-7"
                onSubmit={onSubmit}
                noValidate
              >
                <div
                  className="absolute m-0 h-px w-px overflow-hidden border-0 p-0 [clip:rect(0,0,0,0)] whitespace-nowrap"
                  aria-hidden="true"
                >
                  <label htmlFor="launch-signup-trap">Job title</label>
                  <input id="launch-signup-trap" tabIndex={-1} autoComplete="off" name="trap" />
                  <label htmlFor="launch-signup-website-trap">Company website</label>
                  <input
                    id="launch-signup-website-trap"
                    tabIndex={-1}
                    autoComplete="off"
                    name="websiteTrap"
                  />
                  <label htmlFor="launch-signup-confirm-email-trap">Confirm email</label>
                  <input
                    id="launch-signup-confirm-email-trap"
                    tabIndex={-1}
                    autoComplete="off"
                    name="confirmEmailTrap"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="launch-signup-name"
                    className="font-body text-[10px] font-medium uppercase tracking-[0.14em] text-burgundy/55"
                  >
                    Name
                  </label>
                  <input
                    id="launch-signup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    maxLength={120}
                    className="min-h-[2.75rem] w-full rounded-[var(--cc-pill-radius)] border border-burgundy/20 bg-white px-4 font-body text-sm text-burgundy placeholder:text-burgundy/38 outline-none transition-[border-color,box-shadow] duration-200 focus:border-burgundy/45 focus:ring-2 focus:ring-burgundy/15 sm:min-h-[3rem] sm:px-5 sm:text-[15px]"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="launch-signup-email"
                    className="font-body text-[10px] font-medium uppercase tracking-[0.14em] text-burgundy/55"
                  >
                    Email
                  </label>
                  <input
                    id="launch-signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="min-h-[2.75rem] w-full rounded-[var(--cc-pill-radius)] border border-burgundy/20 bg-white px-4 font-body text-sm text-burgundy placeholder:text-burgundy/38 outline-none transition-[border-color,box-shadow] duration-200 focus:border-burgundy/45 focus:ring-2 focus:ring-burgundy/15 sm:min-h-[3rem] sm:px-5 sm:text-[15px]"
                  />
                </div>
                <TurnstileWidget
                  onToken={setTurnstileToken}
                  onExpire={() => setTurnstileToken("")}
                />
                <button
                  type="submit"
                  disabled={busy}
                  className={ctaButtonClasses({
                    variant: "burgundy",
                    size: "md",
                    isSubmit: true,
                    className: "group mt-1 min-h-[3rem] w-full shrink-0 gap-2 sm:min-h-[3.25rem]",
                  })}
                >
                  {busy ? "…" : (
                    <>
                      Save my January slot
                      <span
                        aria-hidden
                        className="transition-transform duration-200 ease-smooth group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </>
                  )}
                </button>
              </form>
              {error ? (
                <p className="mt-2 font-body text-[10px] text-burgundy/80" role="alert">
                  {error}
                </p>
              ) : null}
              <p className="mt-4 font-display text-[11px] tracking-[0.03em] text-burgundy/50 sm:mt-5">
                Limited spaces. No spam, just your slot. We respect your privacy.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
