import {
  WaitlistField,
  WaitlistForm,
  WaitlistMessage,
  WaitlistSubmit,
} from "@/features/waitlist/components/waitlist-form";

const container = "mx-auto w-full max-w-[1120px] px-6 md:px-10";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 bg-[var(--hv-mist)]/70 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <a href="#top" className="font-display text-2xl">
          Halvane
        </a>
        <a
          href="#preorder"
          className="rounded-full bg-[var(--hv-ink)] px-4 py-1.5 text-sm font-medium text-white"
        >
          Pre-order
        </a>
      </div>
    </header>
  );
}

const specs = [
  { k: "Noise cancelling", v: "Adaptive, 8 microphones, voice pass-through" },
  { k: "Battery", v: "40 h with cancelling on; 10 min charge for 5 h" },
  { k: "Weight", v: "254 g" },
  { k: "Drivers", v: "40 mm, custom dome" },
  { k: "Connection", v: "Bluetooth 5.4, two devices at once, USB‑C audio" },
  { k: "In the case", v: "USB‑C cable, 3.5 mm cable, flat-folding case" },
];

export function Specs() {
  return (
    <section className={`${container} py-28`}>
      <h2 className="font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none">
        The details
      </h2>
      <dl className="mt-12 grid border-t border-[var(--hv-ink)]/15 md:grid-cols-2 md:gap-x-16">
        {specs.map((s) => (
          <div
            key={s.k}
            className="flex flex-col gap-1 border-b border-[var(--hv-ink)]/15 py-5"
          >
            <dt className="text-sm text-[var(--hv-ink-soft)]">{s.k}</dt>
            <dd className="text-lg">{s.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Preorder() {
  return (
    <section id="preorder" className="bg-[var(--hv-ink)] text-white">
      <div
        className={`${container} grid gap-10 py-28 md:grid-cols-[1fr_auto] md:items-end`}
      >
        <div>
          <h2 className="font-display text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95]">
            Ships in March. $349.
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/70">
            Leave your email and we’ll hold one in your finish. No payment until
            it ships.
          </p>
        </div>
        <WaitlistForm
          product="halvane"
          className="flex w-full flex-col gap-2 md:w-[26rem]"
        >
          <div className="flex flex-col gap-2 sm:flex-row">
            <WaitlistField
              className="flex-1"
              label="Email"
              placeholder="you@email.com"
            />
            <WaitlistSubmit className="rounded-full bg-[var(--hv-copper)] text-white outline-white">
              Hold my pair
            </WaitlistSubmit>
          </div>
          <WaitlistMessage className="text-white/70" />
        </WaitlistForm>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      className={`${container} flex flex-col gap-3 py-10 text-sm text-[var(--hv-ink-soft)]`}
    >
      <p>
        Halvane is a fictional product made as a design and development demo.
      </p>
      <p>
        3D model based on “Wireless headphone” by Nj Young, licensed under{" "}
        <a
          className="underline underline-offset-2"
          href="http://creativecommons.org/licenses/by/4.0/"
          rel="noreferrer license"
          target="_blank"
        >
          CC BY 4.0
        </a>
        ; materials and colors changed.
      </p>
    </footer>
  );
}
