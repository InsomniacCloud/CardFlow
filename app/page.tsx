import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-16 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-slate-500">CardFlow UI rebuild</p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Editable Next.js dashboard starting point
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300">
          The preview export has been archived. This app is now ready to continue with a React-first dashboard UI at /dashboard.
        </p>
        <Link
          href="/dashboard"
          className="mt-10 inline-flex rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Open dashboard
        </Link>
      </div>
    </main>
  );
}
