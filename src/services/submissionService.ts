import type { ContestFormValues } from '@/schemas/photoContestSchema';

export async function createSubmission(data: ContestFormValues) {
  const res = await fetch('/api/contest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error('Failed to create submission');
  }
  return res.json();
}

export async function getSubmissions() {
  const res = await fetch('/api/contest', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch submissions');
  }
  return res.json();
}