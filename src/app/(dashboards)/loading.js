export default function DashboardLoading() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="h-40 animate-pulse rounded-3xl bg-slate-200" />

        <div className="grid gap-5 md:grid-cols-3">
          <div className="h-32 animate-pulse rounded-3xl bg-slate-200" />
          <div className="h-32 animate-pulse rounded-3xl bg-slate-200" />
          <div className="h-32 animate-pulse rounded-3xl bg-slate-200" />
        </div>

        <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />
      </div>
    </main>
  );
}