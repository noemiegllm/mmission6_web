'use client';

import { useState } from 'react';
import type { Camera } from '@/lib/cameras';
import CameraCard from '@/components/CameraCard';

export default function CameraGrid({ cameras }: { cameras: Camera[] }) {
  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [cartCount, setCartCount] = useState(0);

  function handleLike(id: number) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleAddToCart() {
    setCartCount((c) => c + 1);
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
        <span>{cameras.length} cameras available</span>
        <span className="rounded-lg border border-zinc-200 px-3 py-1.5 font-medium dark:border-zinc-700">
          Cart ({cartCount}) · Saved ({likedIds.length})
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {cameras.map((camera) => (
          <CameraCard
            key={camera.id}
            camera={camera}
            isLiked={likedIds.includes(camera.id)}
            onLike={handleLike}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}