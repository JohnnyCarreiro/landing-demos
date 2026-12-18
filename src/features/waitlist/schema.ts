import { z } from "zod";

export const joinWaitlistSchema = z.object({
  email: z.email(),
  product: z.enum(["ledgerloom", "halvane"]),
});

export type JoinWaitlistInput = z.infer<typeof joinWaitlistSchema>;

export type WaitlistEntry = { email: string; position: number };

export type JoinWaitlistError =
  | { kind: "invalid_email"; value: string }
  | { kind: "already_joined"; email: string; position: number };
