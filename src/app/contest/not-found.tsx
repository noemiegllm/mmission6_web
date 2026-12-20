import Link from 'next/link';

export default function ContestNotFound() {
  return (
    <div className="rounded-xl border border-zinc-200 p-8 text-center dark:border-zinc-800">
      <h2 className="text-2xl font-bold">Camera not found</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        This camera does not exist in our catalog.
      </p>
      <Link
        href="/shop"
        className="mt-4 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
      >
        Back to catalog
      </Link>
    </div>
  );
}