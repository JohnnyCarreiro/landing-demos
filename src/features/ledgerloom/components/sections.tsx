import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  WaitlistField,
  WaitlistForm,
  WaitlistMessage,
  WaitlistSubmit,
} from "@/features/waitlist/components/waitlist-form";
import { Loom } from "./loom";

const container = "mx-auto w-full max-w-[1180px] px-6 md:px-10";

export function Nav() {
  return (
    <header className={`${container} flex h-20 items-center justify-between`}>
      <a
        href="#top"
        className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight"
      >
        <LoomMark />
        Ledgerloom
      </a>
      <nav className="hidden gap-8 text-[15px] text-[var(--ll-ink-soft)] md:flex">
        <a href="#how" className="hover:text-[var(--ll-ink)]">
          How matching works
        </a>
        <a href="#pricing" className="hover:text-[var(--ll-ink)]">
          Pricing
        </a>
        <a href="#faq" className="hover:text-[var(--ll-ink)]">
          Questions
        </a>
      </nav>
      <a
        href="#join"
        className="rounded-[4px] bg-[var(--ll-ink)] px-4 py-2 text-[15px] font-semibold text-white"
      >
        Join the waitlist
      </a>
    </header>
  );
}

function LoomMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        d="M3 6h18"
        stroke="var(--ll-saffron)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M3 12h18"
        stroke="var(--ll-teal)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M3 18h18"
        stroke="var(--ll-madder)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M8 3v18M16 3v18"
        stroke="var(--ll-ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className={`${container} grid gap-14 pt-10 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:pt-16`}
    >
      <div className="max-w-[34rem]">
        <h1 className="font-heading text-[clamp(2.5rem,4.2vw,3.8rem)] leading-[1.02] font-bold tracking-[-0.03em] [font-stretch:88%]">
          Your books, woven together every morning.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-[var(--ll-ink-soft)]">
          Ledgerloom pulls in your bank feed, invoices and receipts, matches
          them, and hands you a ledger that already balances. You only review
          the few it couldn’t match.
        </p>
        <WaitlistForm
          product="ledgerloom"
          className="mt-9 flex max-w-md flex-col gap-2"
        >
          <div className="flex flex-col gap-2 sm:flex-row">
            <WaitlistField className="flex-1" />
            <WaitlistSubmit className="bg-[var(--ll-ink)] text-white outline-[var(--ll-ink)]">
              Join the waitlist
            </WaitlistSubmit>
          </div>
          <WaitlistMessage className="text-[var(--ll-ink-soft)]" />
        </WaitlistForm>
        <p className="mt-1 text-sm text-[var(--ll-ink-soft)]">
          Opening to 200 small businesses in April.
        </p>
      </div>
      <Loom />
    </section>
  );
}

const steps = [
  {
    title: "Connect your accounts",
    body: "Link your business bank account and forward invoices and receipts to your Ledgerloom inbox. Read-only access; we never move money.",
  },
  {
    title: "Ledgerloom matches overnight",
    body: "Each payment is paired with the invoice or receipt it belongs to, using amount, date, payer name and reference. Splits and partial payments included.",
  },
  {
    title: "You review the exceptions",
    body: "Most mornings that’s a handful of items. Approve a suggestion, attach a missing receipt, or write a rule so it never asks again.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="border-y border-[var(--ll-rule)] bg-white">
      <div className={`${container} py-24`}>
        <h2 className="max-w-xl font-heading text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.08] font-bold tracking-[-0.02em]">
          How matching works
        </h2>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative border-t-2 border-[var(--ll-ink)] pt-6"
            >
              <span className="font-heading text-sm font-semibold text-[var(--ll-ink-soft)] tabular-nums">
                Step {i + 1}
              </span>
              <h3 className="mt-2 font-heading text-xl font-semibold">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--ll-ink-soft)]">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const evidence = [
  { signal: "Amount", detail: "$2,480.00 on both sides", strong: true },
  {
    signal: "Reference",
    detail: "“INV-1042” found in the transfer memo",
    strong: true,
  },
  {
    signal: "Payer",
    detail: "“HARBOR PRINT CO LLC” ≈ Harbor Print Co.",
    strong: true,
  },
  { signal: "Date", detail: "Paid 2 days after the due date", strong: false },
];

export function WhyMatched() {
  return (
    <section
      className={`${container} grid gap-12 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-start`}
    >
      <div className="max-w-md">
        <h2 className="font-heading text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.08] font-bold tracking-[-0.02em]">
          Every match shows its reasons.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[var(--ll-ink-soft)]">
          No black box. Open any line and see exactly why Ledgerloom paired it,
          so you and your accountant can trust the books without re-checking
          them.
        </p>
      </div>
      <figure className="rounded-[6px] bg-white ring-1 ring-[var(--ll-rule)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--ll-rule)] px-6 py-4">
          <p className="font-heading font-semibold">
            Harbor Print Co. — invoice 1042
          </p>
          <p className="tabular-nums font-medium">+2,480.00</p>
        </div>
        <dl className="divide-y divide-[var(--ll-rule)]">
          {evidence.map((e) => (
            <div
              key={e.signal}
              className="grid grid-cols-[7rem_1fr_auto] items-center gap-4 px-6 py-3.5 text-[15px]"
            >
              <dt className="text-[var(--ll-ink-soft)]">{e.signal}</dt>
              <dd>{e.detail}</dd>
              <dd
                className={
                  e.strong
                    ? "text-[var(--ll-teal)]"
                    : "text-[var(--ll-saffron-deep)]"
                }
              >
                {e.strong ? "Strong" : "Weak"}
              </dd>
            </div>
          ))}
        </dl>
        <figcaption className="border-t border-[var(--ll-rule)] px-6 py-4 text-sm text-[var(--ll-ink-soft)]">
          Three strong signals out of four: matched automatically. One strong
          signal or fewer goes to your review list.
        </figcaption>
      </figure>
    </section>
  );
}

const capabilities = [
  {
    title: "Receipts from anywhere",
    body: "Snap a photo, forward an email, or drop a PDF. Totals and tax are read for you.",
  },
  {
    title: "Rules in plain words",
    body: "“Anything from Northway Fuel under $150 is fuel for the van.” Readable, editable, yours.",
  },
  {
    title: "Your accountant, invited",
    body: "Give read or review access. They see the same matched books you do.",
  },
  {
    title: "Exports that file cleanly",
    body: "Quarter-end packs as CSV, PDF and the formats common accounting tools import.",
  },
  {
    title: "More than one currency",
    body: "Foreign payments are matched at the rate your bank actually used.",
  },
  {
    title: "Nothing moves money",
    body: "Read-only bank connections. Ledgerloom can’t pay, transfer or withdraw.",
  },
];

export function Capabilities() {
  return (
    <section className="bg-[var(--ll-ink)] text-white">
      <div className={`${container} py-24`}>
        <h2 className="max-w-2xl font-heading text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.08] font-bold tracking-[-0.02em]">
          Built for owners who would rather be running the business.
        </h2>
        <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <div
              key={c.title}
              className="border-l-2 pl-5"
              style={{ borderColor: threadColor(i) }}
            >
              <dt className="font-heading text-lg font-semibold">{c.title}</dt>
              <dd className="mt-2 leading-relaxed text-white/72">{c.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const threadColor = (i: number) =>
  ["var(--ll-saffron)", "var(--ll-teal)", "var(--ll-madder)"][i % 3];

const plans = [
  {
    name: "Solo",
    price: 12,
    who: "Freelancers and one-person shops",
    items: ["1 bank account", "200 transactions a month", "Receipt inbox"],
  },
  {
    name: "Studio",
    price: 29,
    who: "Small teams with a few accounts",
    items: [
      "4 bank accounts",
      "1,500 transactions a month",
      "Accountant access",
      "Rules",
    ],
    featured: true,
  },
  {
    name: "Firm",
    price: 79,
    who: "Busy businesses and multi-entity owners",
    items: [
      "Unlimited accounts",
      "Unlimited transactions",
      "Up to 3 entities",
      "Priority review support",
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className={`${container} py-24`}>
      <h2 className="font-heading text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.08] font-bold tracking-[-0.02em]">
        Pricing
      </h2>
      <p className="mt-4 max-w-lg text-lg text-[var(--ll-ink-soft)]">
        Monthly, in US dollars. Waitlist members get their first three months
        free.
      </p>
      <div className="mt-12 grid overflow-hidden rounded-[6px] ring-1 ring-[var(--ll-rule)] md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col gap-5 border-[var(--ll-rule)] p-8 not-last:border-b md:not-last:border-r md:not-last:border-b-0 ${p.featured ? "bg-white" : ""}`}
          >
            <div>
              <h3 className="font-heading text-xl font-semibold">
                {p.name}
                {p.featured && (
                  <span className="ml-3 rounded-full bg-[var(--ll-teal)]/12 px-2.5 py-0.5 align-middle text-xs font-medium text-[var(--ll-teal)]">
                    Most chosen
                  </span>
                )}
              </h3>
              <p className="mt-1 text-[15px] text-[var(--ll-ink-soft)]">
                {p.who}
              </p>
            </div>
            <p className="font-heading text-4xl font-bold tabular-nums">
              ${p.price}
              <span className="text-base font-normal text-[var(--ll-ink-soft)]">
                {" "}
                / month
              </span>
            </p>
            <ul className="flex flex-col gap-2 text-[15px]">
              {p.items.map((it) => (
                <li key={it} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-2.5 h-0.5 w-3 shrink-0 bg-[var(--ll-ink)]"
                  />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Is my bank data safe?",
    a: "Connections are read-only and encrypted in transit and at rest. Ledgerloom can see transactions; it can’t move money.",
  },
  {
    q: "Does it replace my accountant?",
    a: "No. It replaces the hours of matching before your accountant gets involved. Most owners invite their accountant on day one.",
  },
  {
    q: "What happens to items it can’t match?",
    a: "They wait in your review list with the best suggestions it found. Nothing is booked until you approve it.",
  },
  {
    q: "Can I export everything if I leave?",
    a: "Yes. Your ledger, receipts and rules export as CSV and PDF at any time, on every plan.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-[var(--ll-rule)] bg-white">
      <div
        className={`${container} grid gap-10 py-24 lg:grid-cols-[0.8fr_1.2fr]`}
      >
        <h2 className="font-heading text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.08] font-bold tracking-[-0.02em]">
          Questions owners ask first
        </h2>
        <Accordion className="border-t border-[var(--ll-rule)]">
          {faqs.map((f) => (
            <AccordionItem
              key={f.q}
              value={f.q}
              className="border-[var(--ll-rule)]"
            >
              <AccordionTrigger className="py-5 text-[17px] font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-[16px] leading-relaxed text-[var(--ll-ink-soft)]">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCall() {
  return (
    <section id="join" className={`${container} py-24`}>
      <div className="grid gap-8 rounded-[6px] bg-[var(--ll-ink)] p-10 text-white md:grid-cols-[1fr_auto] md:items-end md:p-14">
        <div>
          <h2 className="font-heading text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.08] font-bold tracking-[-0.02em]">
            Close March without the shoebox.
          </h2>
          <p className="mt-4 max-w-md text-lg text-white/72">
            Join the waitlist and get the first three months free when your spot
            opens.
          </p>
        </div>
        <WaitlistForm
          product="ledgerloom"
          className="flex w-full flex-col gap-2 md:w-[26rem]"
        >
          <div className="flex flex-col gap-2 sm:flex-row">
            <WaitlistField className="flex-1" />
            <WaitlistSubmit className="bg-[var(--ll-saffron)] text-[var(--ll-ink)] outline-white">
              Join the waitlist
            </WaitlistSubmit>
          </div>
          <WaitlistMessage className="text-white/72" />
        </WaitlistForm>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      className={`${container} flex flex-col gap-2 border-t border-[var(--ll-rule)] py-10 text-sm text-[var(--ll-ink-soft)] sm:flex-row sm:justify-between`}
    >
      <p className="flex items-center gap-2 font-heading font-semibold text-[var(--ll-ink)]">
        <LoomMark /> Ledgerloom
      </p>
      <p>
        Ledgerloom is a fictional product made as a design and development demo.
      </p>
    </footer>
  );
}
