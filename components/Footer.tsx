export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 px-6 py-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-sm text-zinc-400">
        <p>Built by Elijah.</p>
        <p>A small project. No company. No funding. Just an idea I wanted to exist.</p>
        <a
          href="#"
          className="text-zinc-400 transition-colors hover:text-emerald-400"
        >
          Twitter
        </a>
      </div>
    </footer>
  );
}
