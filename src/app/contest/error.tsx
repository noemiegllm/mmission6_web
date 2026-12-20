'use client';

export default function ContestError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-xl border border-red-300 bg-red-50 p-8 text-center dark:border-red-900 dark:bg-red-950/40">
      <h2 className="text-xl font-bold text-red-700 dark:text-red-300">
        Unable to load the contest form
      </h2>
      <p className="mt-2 text-sm text-red-600 dark:text-red-400">
        {error.message || 'An unexpected error occurred.'}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 cursor-pointer rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
      >
        Retry
      </button>
    </div>
  );
}