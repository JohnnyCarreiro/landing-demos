"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";
import type { JoinWaitlistInput } from "../schema";
import { useWaitlist } from "../store";

/**
 * Composable waitlist form: the root wires the store, children decide the layout.
 *   <WaitlistForm product="ledgerloom">
 *     <WaitlistField />
 *     <WaitlistSubmit>Join the waitlist</WaitlistSubmit>
 *     <WaitlistMessage />
 *   </WaitlistForm>
 */
export function WaitlistForm({
  product,
  className,
  children,
}: {
  product: JoinWaitlistInput["product"];
  className?: string;
  children: React.ReactNode;
}) {
  const join = useWaitlist((s) => s.join);
  return (
    <form
      noValidate
      className={className}
      action={(fd) => join({ email: String(fd.get("email") ?? ""), product })}
    >
      {children}
    </form>
  );
}

export function WaitlistField({
  className,
  label = "Work email",
  placeholder = "you@yourbusiness.com",
}: {
  className?: string;
  label?: string;
  placeholder?: string;
}) {
  const id = useId();
  const failed = useWaitlist((s) => s.status === "failed");
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name="email"
        type="email"
        autoComplete="email"
        placeholder={placeholder}
        aria-invalid={failed || undefined}
        className="h-11 w-full rounded-[4px] border border-current/25 bg-transparent px-3.5 text-[15px] outline-none placeholder:opacity-60 focus-visible:border-current focus-visible:ring-2 focus-visible:ring-current/30 aria-invalid:border-[var(--ll-madder,#b4483c)]"
      />
    </div>
  );
}

export function WaitlistSubmit({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const sending = useWaitlist((s) => s.status === "sending");
  return (
    <button
      type="submit"
      disabled={sending}
      className={cn(
        "h-11 shrink-0 rounded-[4px] px-5 text-[15px] font-semibold transition-opacity disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2",
        className,
      )}
    >
      {sending ? "Joining…" : children}
    </button>
  );
}

export function WaitlistMessage({ className }: { className?: string }) {
  const message = useWaitlist((s) => s.message);
  return (
    <p aria-live="polite" className={cn("min-h-5 text-sm", className)}>
      {message}
    </p>
  );
}
