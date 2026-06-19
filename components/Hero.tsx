import EmailForm from "@/components/EmailForm";

export default function Hero() {
  return (
    <section className="px-6 pt-24 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
          A second thought before every checkout.
        </h1>
        <p className="mt-6 text-lg text-zinc-400 sm:text-xl">
          A free browser extension that shows you what you&apos;re really
          spending — right before you click &ldquo;buy.&rdquo;
        </p>
        <EmailForm />
      </div>
    </section>
  );
}
