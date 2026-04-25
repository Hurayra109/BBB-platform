export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-950" />

        <h1 className="mt-6 text-2xl font-black text-slate-950">
          Loading...
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Preparing your trust platform demo.
        </p>
      </div>
    </main>
  );
}