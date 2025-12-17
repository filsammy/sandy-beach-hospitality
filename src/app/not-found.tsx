import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h2 className="text-4xl font-bold text-brand-orange mb-4">404</h2>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Page Not Found</h1>
      <p className="text-gray-600 mb-8 max-w-md">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="rounded-full bg-brand-orange px-8 py-3 text-white font-semibold transition-colors hover:bg-brand-orange/90"
      >
        Return Home
      </Link>
    </div>
  );
}