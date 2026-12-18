"use client";

import { match } from "@consolidados/results";
import { toast } from "sonner";
import { create } from "zustand";
import { fromWire } from "@/lib/result-wire";
import { joinWaitlist } from "./actions";
import type { JoinWaitlistError, JoinWaitlistInput } from "./schema";

type Status = "idle" | "sending" | "joined" | "failed";

type WaitlistState = {
  status: Status;
  message: string | null;
  join: (input: JoinWaitlistInput) => Promise<void>;
};

// The "service": all behaviour lives here; components only render state and call `join`.
export const useWaitlist = create<WaitlistState>()((set) => ({
  status: "idle",
  message: null,
  join: async (input) => {
    set({ status: "sending", message: null });
    const result = fromWire(await joinWaitlist(input));
    match(result, {
      Ok: (entry) => {
        const message = `You're number ${entry.position.toLocaleString("en-US")} on the list.`;
        set({ status: "joined", message });
        toast.success("Joined the waitlist", { description: message });
      },
      Err: (error) => {
        // Explicit generics: without them TS picks the generic object overload and R becomes unknown.
        const message = match<JoinWaitlistError, "kind", string>(
          error,
          {
            invalid_email: (e) =>
              e.value
                ? `"${e.value}" isn't a valid email address.`
                : "Enter your email address.",
            already_joined: (e) =>
              `${e.email} is already on the list, at number ${e.position.toLocaleString("en-US")}.`,
          },
          "kind",
        );
        set({ status: "failed", message });
        toast.error("Couldn't join the waitlist", { description: message });
      },
    });
  },
}));
