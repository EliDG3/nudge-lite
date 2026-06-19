const STEPS = [
  {
    n: "1",
    title: "Install the extension",
    body: "Free. Works in Chrome, Firefox, Edge. No account required.",
  },
  {
    n: "2",
    title: "Browse normally",
    body:
      "Nudge stays quiet until you're at a checkout page. It doesn't track you anywhere else.",
  },
  {
    n: "3",
    title: "See the Nudge",
    body:
      "A small card appears. Read it. Dismiss it. Keep going. Or close the tab. Your call.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
          How it works
        </h2>
        <ol className="mt-10 space-y-8">
          {STEPS.map((step) => (
            <li key={step.n} className="flex gap-6">
              <span className="font-mono text-2xl text-emerald-500">
                {step.n}
              </span>
              <div>
                <p className="text-lg font-medium text-zinc-100">
                  {step.title}
                </p>
                <p className="mt-1 text-zinc-400">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
