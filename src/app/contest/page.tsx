import QueryProvider from '@/components/QueryProvider';
import { ContestForm } from '@/components/ContestForm';
import { SubmissionsList } from '@/components/SubmissionsList';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function ContestPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Community
        </p>
        <h1 className="text-3xl font-bold">Photo Contest</h1>
      </div>

      <QueryProvider>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ContestForm />
          </div>

          <section className="lg:col-span-2">
            <SubmissionsList />
          </section>
        </div>
      </QueryProvider>
    </div>
  );
}