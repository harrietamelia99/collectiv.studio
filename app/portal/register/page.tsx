import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Client portal access | Collectiv. Studio",
  robots: { index: false, follow: false },
};

/**
 * Public self-registration is switched off: the portal is invite-only.
 * Clients join through the invite link the studio emails them (`/portal/invite`).
 * Kept as a page (not a 404) so old links and bookmarks explain what to do.
 */
export default function PortalRegisterPage() {
  return (
    <div>
      <Link
        href="/"
        className="font-body text-[11px] uppercase tracking-[0.1em] text-burgundy/55 no-underline hover:text-burgundy"
      >
        ← Back to site
      </Link>
      <h1 className="mt-6 border-l-4 border-burgundy pl-4 font-display text-cc-h2 tracking-[-0.03em] text-burgundy sm:pl-5">
        The portal is invite-only
      </h1>
      <p className="mt-4 max-w-md font-body text-sm font-medium leading-relaxed text-burgundy/80">
        When we start working together, we&apos;ll email you a personal invite link to set up your account. If
        you&apos;re already a client and can&apos;t find it, just get in touch and we&apos;ll send a new one.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/portal/login"
          className="font-body text-[11px] uppercase tracking-[0.1em] text-burgundy underline underline-offset-4"
        >
          Already have an account? Sign in
        </Link>
        <Link
          href="/contactus"
          className="font-body text-[11px] uppercase tracking-[0.1em] text-burgundy underline underline-offset-4"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
