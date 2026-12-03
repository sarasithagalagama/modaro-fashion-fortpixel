import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="modaro-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D95B12]">
        404
      </span>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#171717]">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#525252]">
        The page you are looking for could not be found. Explore our latest
        collections or return to the homepage.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex rounded-full bg-[#F47721] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#D95B12] transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
