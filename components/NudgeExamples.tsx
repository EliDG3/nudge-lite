type Nudge = {
  title: string;
  body: string;
  amount?: string;
};

const NUDGES: Nudge[] = [
  {
    title: "Subscription renewal",
    body:
      "This renews at $14.99/mo on March 14. You started a 7-day free trial on Feb 20.",
    amount: "$14.99/mo",
  },
  {
    title: "Recent spend",
    body:
      "You've spent $183 on Amazon this month.",
    amount: "$183",
  },
  {
    title: "Repeat purchase",
    body:
      "You bought a USB-C cable 2 days ago. This is the same category. Continue?",
  },
  {
    title: "Free trial tracker",
    body:
      "You have 3 free trials running. Adobe in 4 days, Canva in 11, Audible in 19.",
    amount: "3 active",
  },
];

function NudgeCard({ nudge }: { nudge: Nudge }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-emerald-500"
          />
          <span className="text-xs uppercase tracking-wide text-zinc-400">
            {nudge.title}
          </span>
        </div>
        {nudge.amount ? (
          <span className="font-mono text-sm text-zinc-100">
            {nudge.amount}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-zinc-100">{nudge.body}</p>
    </div>
  );
}

export default function NudgeExamples() {
  return (
    <section className="px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
          What it shows you
        </h2>
        <p className="mt-4 text-zinc-400">
          Small, dismissible cards. No blocking. No judgment. Just the info the
          checkout page didn&apos;t show you.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {NUDGES.map((nudge) => (
            <NudgeCard key={nudge.title} nudge={nudge} />
          ))}
        </div>
      </div>
    </section>
  );
}
