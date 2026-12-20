import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCameraBySlug } from '@/lib/cameras';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const camera = getCameraBySlug(slug);

  if (!camera) {
    return { title: 'Camera not found — PhotoStore' };
  }

  return {
    title: `${camera.name} — PhotoStore`,
    description: `Buy ${camera.name} for €${camera.price}.`,
  };
}

export default async function CameraDetailPage({ params }: Props) {
  const { slug } = await params;
  const camera = getCameraBySlug(slug);

  if (!camera) {
    notFound();
  }

  return (
    <article className="grid gap-8 md:grid-cols-2">
      <img
        src={camera.image}
        alt={camera.name}
        className="h-80 w-full rounded-xl object-cover"
      />
      <div className="flex flex-col justify-center gap-4">
        <h2 className="text-3xl font-bold">{camera.name}</h2>
        <p className="text-2xl font-semibold">€{camera.price}</p>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Slug : <code className="font-mono">{camera.slug}</code>
        </p>
        <Link
          href="/shop"
          className="w-fit rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-700"
        >
          Back to shop
        </Link>
      </div>
    </article>
  );
}