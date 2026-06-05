import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full h-[60vh] min-h-96 flex flex-col items-center justify-center p-6 text-center relative font-sans">
      <h2 className="text-3xl font-bold text-brand-black">Page Not Found</h2>
      <p className="mt-3 max-w-md text-gray-500">
        This page cannot be found. It may have been deleted, or it no longer
        exists. Try checking the URL you visited.
      </p>
      <div className="mt-8">
        <Link
          className="px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-hover transition-colors shadow-lg shadow-primary/10 text-sm"
          href="/"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
