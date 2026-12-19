import Link from 'next/link';

export default function Home() {
  return (
    <section className="mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
        Editorial Store &amp; Contest
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
        PhotoStore, the best quality!
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
        Digital cameras for everyday shots and travel, plus an open photography
        contest to submit and review entries.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="rounded-lg bg-zinc-900 px-5 py-3 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          Browse cameras
        </Link>
        <Link
          href="/contest"
          className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold dark:border-zinc-700"
        >
          Enter the contest
        </Link>
      </div>
    </section>
  );
}