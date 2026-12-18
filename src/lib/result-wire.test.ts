import { expect, test } from "bun:test";
import { Err, match, Ok } from "@consolidados/results";
import { fromWire, isWireResult, toWire } from "./result-wire";

test("roundtrip through JSON", () => {
  const ok = fromWire<{ id: number }, never>(
    JSON.parse(JSON.stringify(toWire<{ id: number }, never>(Ok({ id: 1 })))),
  );
  const err = fromWire<never, { kind: string }>(
    JSON.parse(
      JSON.stringify(
        toWire<never, { kind: string }>(Err({ kind: "not_found" })),
      ),
    ),
  );
  expect(match(ok, { Ok: (v) => v.id, Err: () => -1 })).toBe(1);
  expect(match(err, { Ok: () => "x", Err: (e) => e.kind })).toBe("not_found");
  expect(isWireResult({ ok: true, value: 1 })).toBe(true);
  expect(isWireResult({ _value: 1 })).toBe(false);
});
