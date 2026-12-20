import { NextResponse } from 'next/server';
import { contestSchema } from '@/schemas/photoContestSchema';
import { addSubmission, listSubmissions } from '@/lib/contest-store';

export async function GET() {
  return NextResponse.json(listSubmissions(), { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = contestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed',
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const created = addSubmission(parsed.data);
  return NextResponse.json(created, { status: 201 });
}