import type { ContestSubmission } from '@/lib/contest-store';
import type { ContestFormValues } from '@/schemas/photoContestSchema';

export type ValidationIssues = Record<string, string[] | undefined>;

export class ApiError extends Error {
  status: number;
  issues?: ValidationIssues;

  constructor(message: string, status: number, issues?: ValidationIssues) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.issues = issues;
  }
}

interface ErrorPayload {
  error?: string;
  issues?: ValidationIssues;
}

export async function createSubmission(
  data: ContestFormValues
): Promise<ContestSubmission> {
  const res = await fetch('/api/contest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let message = 'Failed to create submission';
    let issues: ValidationIssues | undefined;

    try {
      const payload = (await res.json()) as ErrorPayload;
      if (payload.error) {
        message = payload.error;
      }
      issues = payload.issues;
    } catch {
      // Réponse non-JSON (ex. erreur réseau ou proxy)
    }

    throw new ApiError(message, res.status, issues);
  }

  return res.json() as Promise<ContestSubmission>;
}

export async function getSubmissions(): Promise<ContestSubmission[]> {
  const res = await fetch('/api/contest', { cache: 'no-store' });

  if (!res.ok) {
    let message = 'Failed to fetch submissions';

    try {
      const payload = (await res.json()) as ErrorPayload;
      if (payload.error) {
        message = payload.error;
      }
    } catch {
      // Réponse non-JSON
    }

    throw new ApiError(message, res.status);
  }

  return res.json() as Promise<ContestSubmission[]>;
}