import Link from 'next/link';

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Catalog
          </p>
          <h1 className="text-3xl font-bold">Camera Shop</h1>
        </div>
        <div className="flex gap-4 text-sm">
          <Link href="/shop" className="hover:underline">
            All cameras
          </Link>
          <Link href="/contest" className="hover:underline">
            Photo contest
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}