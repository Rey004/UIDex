import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
        404 · NOT FOUND
      </span>
      <h1 className="font-pixel mt-4 text-4xl text-slate-950">
        Coordinates off the atlas
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The library or page you are looking for could not be found in the
        directory.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          Back to Home
        </Link>
        <Link
          href="/explore"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-300"
        >
          Explore Directory
        </Link>
      </div>
    </div>
  );
}
