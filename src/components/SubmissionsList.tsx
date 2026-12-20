'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getSubmissions } from '@/services/submissionService';
import { listCategories, listLevels } from '@/schemas/photoContestSchema';
import { DetailModal, type SubmissionItem } from './DetailModal';

const selectClasses =
  'w-full appearance-none rounded-xl border border-zinc-300 bg-white py-3 pl-4 pr-10 text-sm text-zinc-900 outline-none transition focus:border-amber-500 dark:border-zinc-800 dark:bg-[#0f1116] dark:text-zinc-100 dark:focus:border-amber-500';

function CornerBrackets() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-3.5 w-3.5 border-r-2 border-t-2 border-amber-500/80"
      />
    </>
  );
}

function SelectChevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function SubmissionsList() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedSubmission, setSelectedSubmission] =
    useState<SubmissionItem | null>(null);

  const {
    data: submissions = [],
    isPending,
    isError,
    error,
  } = useQuery<SubmissionItem[]>({
    queryKey: ['submissions'],
    queryFn: getSubmissions,
  });

  const filteredSubmissions = submissions.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesLevel =
      selectedLevel === 'all' || item.level === selectedLevel;
    return matchesCategory && matchesLevel;
  });

  const hasActiveFilter = selectedCategory !== 'all' || selectedLevel !== 'all';

  return (
    <section className="relative rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm dark:border-zinc-800 dark:bg-[#14171d]">
      <CornerBrackets />

      <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Submissions ({filteredSubmissions.length}
        {hasActiveFilter ? ` / ${submissions.length}` : ''})
      </h2>

      {/* Filtres */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="filter-category"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
          >
            Category
          </label>
          <div className="relative mt-2">
            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={selectClasses}
            >
              <option value="all">All categories</option>
              {listCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>

        <div>
          <label
            htmlFor="filter-level"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400"
          >
            Level
          </label>
          <div className="relative mt-2">
            <select
              id="filter-level"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className={selectClasses}
            >
              <option value="all">All levels</option>
              {listLevels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </div>
      </div>

      {/* États */}
      {isPending ? (
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          Loading submissions...
        </p>
      ) : isError ? (
        <p
          role="alert"
          className="mt-6 text-sm font-medium text-red-600 dark:text-red-400"
        >
          {error instanceof Error ? error.message : 'Failed to load submissions.'}
        </p>
      ) : submissions.length === 0 ? (
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          No submissions yet.
        </p>
      ) : filteredSubmissions.length === 0 ? (
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          No submissions match the selected filters.
        </p>
      ) : (
        <ul className="mt-6 space-y-3">
          {filteredSubmissions.map((item, index) => (
            <li key={item.id ?? index}>
              <button
                type="button"
                onClick={() => setSelectedSubmission(item)}
                className="w-full cursor-pointer rounded-xl border border-zinc-200 border-l-4 border-l-amber-500 bg-zinc-50 px-5 py-4 text-left text-sm transition hover:border-amber-500/70 hover:bg-zinc-100 dark:border-zinc-800 dark:border-l-amber-500 dark:bg-[#191d24] dark:hover:bg-[#1f242d]"
              >
                <span className="font-semibold text-amber-500">
                  {item.photoTitle}
                </span>{' '}
                <span className="text-zinc-500 dark:text-zinc-400">—</span>{' '}
                <span className="text-zinc-900 dark:text-zinc-100">
                  {item.name} {item.surname}
                </span>{' '}
                <span className="text-zinc-500 dark:text-zinc-400">
                  ({item.category} · {item.level})
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <DetailModal
        submission={selectedSubmission}
        onClose={() => setSelectedSubmission(null)}
      />
    </section>
  );
}