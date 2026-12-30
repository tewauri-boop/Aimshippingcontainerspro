import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-[#F7F5F0] text-[#0B0F17]">
      <div className="max-w-md text-center space-y-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6A1D]">404</p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl">Page not found</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          The page you are looking for does not exist or may have moved. Browse our Australian
          shipping container catalog or return to the homepage.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="h-10 px-5 rounded-md bg-[#0B0F17] text-[#F0D78C] text-xs font-bold inline-flex items-center justify-center hover:bg-[#182132] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/shop"
            className="h-10 px-5 rounded-md border border-[#C8A24D] text-[#0B0F17] text-xs font-bold inline-flex items-center justify-center hover:bg-white transition-colors"
          >
            Browse Catalog
          </Link>
        </div>
      </div>
    </main>
  );
}
