"use server";

import { Err } from "@consolidados/results";
import { toWire, type WireResult } from "@/lib/result-wire";
import { addToWaitlist } from "./repository";
import {
  type JoinWaitlistError,
  joinWaitlistSchema,
  type WaitlistEntry,
} from "./schema";

export async function joinWaitlist(
  input: unknown,
): Promise<WireResult<WaitlistEntry, JoinWaitlistError>> {
  const parsed = joinWaitlistSchema.safeParse(input);
  if (!parsed.success) {
    const value =
      typeof input === "object" && input !== null && "email" in input
        ? String(input.email)
        : "";
    return toWire<WaitlistEntry, JoinWaitlistError>(
      Err({ kind: "invalid_email", value }),
    );
  }
  return toWire(await addToWaitlist(parsed.data));
}
