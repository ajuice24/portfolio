"use client";

import { Check, Mail } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${email}`}
      className="group inline-flex min-h-14 max-w-full cursor-pointer items-center gap-3 rounded-full border border-foreground/25 bg-card py-1.5 pr-4 pl-1.5 text-[0.95rem] sm:pr-6 shadow-[0_2px_0_var(--border)] transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/50 active:translate-y-0 motion-reduce:transition-none sm:text-lg"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-background transition-transform duration-200 group-hover:rotate-[-8deg] group-hover:scale-105 motion-reduce:transition-none">
        {copied ? <Check className="size-5" aria-hidden /> : <Mail className="size-5" aria-hidden />}
      </span>
      <span className="truncate">{email}</span>
      <span className="text-sm text-muted-foreground" aria-live="polite">
        {copied ? "copied!" : "copy"}
      </span>
    </button>
  );
}

const noopSubscribe = () => () => {};

/** Empty on the server, the current year in the browser, so the prerender never bakes in a date. */
export function Year() {
  const year = useSyncExternalStore(
    noopSubscribe,
    () => String(new Date().getFullYear()),
    () => "",
  );
  return <>{year}</>;
}
