export function LoadingState({ label = "Getting things ready" }: { label?: string }) {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[2rem] border border-border bg-card p-7 shadow-xl shadow-foreground/5 sm:p-10" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div className="loading-bar h-12 w-12 rounded-2xl" aria-hidden="true" />
      <div className="loading-bar mt-7 h-8 w-3/4 rounded-lg" aria-hidden="true" />
      <div className="loading-bar mt-4 h-4 w-full rounded-md" aria-hidden="true" />
      <div className="loading-bar mt-2 h-4 w-5/6 rounded-md" aria-hidden="true" />
      <div className="loading-bar mx-auto mt-8 h-11 w-36 rounded-full" aria-hidden="true" />
    </div>
  );
}