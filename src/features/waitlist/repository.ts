import "server-only";
import { Err, Ok, type Result } from "@consolidados/results";
import type {
  JoinWaitlistError,
  JoinWaitlistInput,
  WaitlistEntry,
} from "./schema";

// Demo storage: in memory, per server process. A real project swaps this for Postgres;
// the function signature (returning Result) stays the same.
const entries = new Map<string, WaitlistEntry>();

export async function addToWaitlist(
  input: JoinWaitlistInput,
): Promise<Result<WaitlistEntry, JoinWaitlistError>> {
  const key = `${input.product}:${input.email.toLowerCase()}`;
  const existing = entries.get(key);
  if (existing) {
    return Err({
      kind: "already_joined",
      email: input.email,
      position: existing.position,
    });
  }
  // Fictional head start so the demo doesn't say "you are #1".
  const entry = { email: input.email, position: 1_284 + entries.size };
  entries.set(key, entry);
  return Ok(entry);
}
