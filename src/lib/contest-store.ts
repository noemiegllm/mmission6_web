import type { ContestFormValues } from '@/schemas/photoContestSchema';

export interface ContestSubmission extends ContestFormValues {
  id: string;
  createdAt: string;
}

const globalForContest = globalThis as typeof globalThis & {
  __photoStoreSubmissions?: ContestSubmission[];
};

const initialSubmissions: ContestSubmission[] = [
  {
    id: 'sub-1',
    name: 'Camille',
    surname: 'Laurent',
    email: 'camille@example.com',
    age: 26,
    level: 'amateur',
    category: 'Street',
    photoTitle: 'Morning Fog on Pont Neuf',
    photoUrl:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80',
    description: 'Shot handheld right after sunrise.',
    acceptsRules: true,
    acceptsTerms: true,
    createdAt: '2026-12-18T09:00:00.000Z',
  },
];

function getStore(): ContestSubmission[] {
  if (!globalForContest.__photoStoreSubmissions) {
    globalForContest.__photoStoreSubmissions = [...initialSubmissions];
  }
  return globalForContest.__photoStoreSubmissions;
}

export function listSubmissions(): ContestSubmission[] {
  return [...getStore()].reverse();
}

export function addSubmission(data: ContestFormValues): ContestSubmission {
  const entry: ContestSubmission = {
    ...data,
    id: `sub-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };

  getStore().push(entry);
  return entry;
}