/**
 * Result <-> wire format.
 *
 * `Ok`/`Err` from @consolidados/results are class instances tagged with a
 * Symbol. Two things break them across a boundary:
 * - `JSON.stringify` drops the tag and the methods.
 * - Server Functions / Server Components only serialize plain objects.
 *
 * Server side: return `toWire(result)`. Client side: `fromWire(wire)`, which
 * gives back a real Result so `match` works for pages, toasts and messages.
 *
 * Local helper on purpose (decision 18/12/2026). Once it stabilizes, it moves
 * into @consolidados/results.
 */
import { Err, match, Ok, type Result } from "@consolidados/results";

export type WireResult<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export function toWire<T, E>(result: Result<T, E>): WireResult<T, E> {
  return match(result, {
    Ok: (value) => ({ ok: true, value: value as T }) as const,
    Err: (error) => ({ ok: false, error: error as E }) as const,
  });
}

export function fromWire<T, E>(wire: WireResult<T, E>): Result<T, E> {
  // The library wraps T/E in OkType/ErrType (never-guards); a generic T can't be
  // proven equal to OkType<T>, so the cast is required and safe here.
  return (wire.ok ? Ok(wire.value) : Err(wire.error)) as Result<T, E>;
}

/** Shape check for untrusted input (fetch bodies). Validate `value`/`error` with Zod on top. */
export function isWireResult(
  input: unknown,
): input is WireResult<unknown, unknown> {
  if (typeof input !== "object" || input === null || !("ok" in input))
    return false;
  const ok = (input as { ok: unknown }).ok;
  return (
    (ok === true && "value" in input) || (ok === false && "error" in input)
  );
}
