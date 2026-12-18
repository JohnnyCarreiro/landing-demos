import Link from "next/link";

const demos = [
  {
    href: "/ledgerloom",
    name: "Ledgerloom",
    what: "SaaS landing page: bookkeeping for small businesses",
  },
  {
    href: "/halvane",
    name: "Halvane One",
    what: "Product launch: 3D product, scroll story, live finish picker",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-24">
      <h1 className="text-3xl font-semibold tracking-tight">Landing demos</h1>
      <p className="mt-3 text-muted-foreground">
        Fictional products built as portfolio pieces.
      </p>
      <ul className="mt-10 divide-y border-y">
        {demos.map((d) => (
          <li key={d.href}>
            <Link
              href={d.href}
              className="flex flex-col gap-1 py-5 hover:bg-muted/50"
            >
              <span className="font-medium">{d.name}</span>
              <span className="text-sm text-muted-foreground">{d.what}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
