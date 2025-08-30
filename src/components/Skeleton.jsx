export function TextSkeleton({ lines = 3 }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-4 rounded bg-gray-200 dark:bg-slate-700 animate-pulse" />
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border bg-white dark:bg-slate-800 p-5 shadow-sm">
      <div className="h-5 w-1/3 rounded bg-gray-200 dark:bg-slate-700 animate-pulse" />
      <div className="mt-3 space-y-2">
        <div className="h-4 rounded bg-gray-200 dark:bg-slate-700 animate-pulse" />
        <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-slate-700 animate-pulse" />
      </div>
      <div className="h-4 w-20 mt-4 rounded bg-gray-200 dark:bg-slate-700 animate-pulse" />
    </div>
  );
}
