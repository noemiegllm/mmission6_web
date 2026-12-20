'use client';

import { useEffect, useRef } from 'react';
import type { ContestFormValues } from '@/schemas/photoContestSchema';

export type SubmissionItem = ContestFormValues & {
  id?: string | number;
  createdAt?: string;
};

type SubmissionModalProps = {
  submission: SubmissionItem | null;
  onClose: () => void;
};

export function DetailModal({ submission, onClose }: SubmissionModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!submission) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [submission, onClose]);

  if (!submission) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-photo-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#161920]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-7 py-6 dark:border-zinc-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-500">
              {submission.category} · {submission.level}
            </span>
            <h3
              id="modal-photo-title"
              className="mt-1.5 text-2xl font-bold text-zinc-900 dark:text-zinc-100"
            >
              {submission.photoTitle}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex size-10 cursor-pointer items-center justify-center rounded-xl border border-zinc-300 text-base text-zinc-600 transition hover:border-amber-500 hover:text-amber-500 dark:border-zinc-700 dark:bg-[#1c2029] dark:text-zinc-300"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="grid gap-7 p-7 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 p-2 dark:border-zinc-800">
            <img
              src={submission.photoUrl}
              alt={submission.photoTitle}
              className="max-h-[420px] w-full rounded-lg object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-amber-500">
                Description
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {submission.description?.trim()
                  ? submission.description
                  : 'No description provided.'}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-amber-500">
                Photographer
              </h4>
              <dl className="mt-2 divide-y divide-zinc-200 border-t border-zinc-200 text-sm dark:divide-zinc-800 dark:border-zinc-800">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500 dark:text-zinc-400">Name</dt>
                  <dd className="text-right font-semibold text-zinc-900 dark:text-zinc-100">
                    {submission.name} {submission.surname}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500 dark:text-zinc-400">Email</dt>
                  <dd className="break-all text-right font-semibold text-zinc-900 dark:text-zinc-100">
                    {submission.email}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500 dark:text-zinc-400">Age</dt>
                  <dd className="text-right font-semibold text-zinc-900 dark:text-zinc-100">
                    {submission.age} years old
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500 dark:text-zinc-400">Level</dt>
                  <dd className="text-right font-semibold text-zinc-900 dark:text-zinc-100">
                    {submission.level}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-zinc-500 dark:text-zinc-400">Category</dt>
                  <dd className="text-right font-semibold text-zinc-900 dark:text-zinc-100">
                    {submission.category}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}