'use client';

import Link from 'next/link';
import type { Camera } from '@/lib/cameras';

type CameraCardProps = {
  camera: Camera;
  isLiked: boolean;
  onLike: (id: number) => void;
  onAddToCart: () => void;
};

export default function CameraCard({
  camera,
  isLiked,
  onLike,
  onAddToCart,
}: CameraCardProps) {
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <Link
          href={`/shop/${camera.slug}`}
          className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-zinc-100 p-4 dark:bg-zinc-800/70"
        >
          <img
            src={camera.image}
            alt={camera.name}
            className="max-h-full max-w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="p-4">
          <div className="flex items-center justify-between gap-2">
            <Link href={`/shop/${camera.slug}`} className="hover:underline">
              <h2 className="text-lg font-bold">{camera.name}</h2>
            </Link>

            <button
              type="button"
              onClick={() => onLike(camera.id)}
              aria-label={`Like ${camera.name}`}
              aria-pressed={isLiked}
              className="cursor-pointer rounded-full border border-zinc-200 px-3 py-1 text-sm hover:border-brand active:bg-zinc-200 dark:border-zinc-700 dark:active:bg-zinc-800"
            >
              {isLiked ? '♥' : '♡'}
            </button>
          </div>

          <p className="mt-2 font-semibold text-zinc-600 dark:text-zinc-300">
            €{camera.price}
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <button
          type="button"
          onClick={onAddToCart}
          className="w-full cursor-pointer rounded-lg bg-brand py-2 font-semibold text-white transition hover:bg-brand-dark active:scale-95 active:bg-amber-700"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}