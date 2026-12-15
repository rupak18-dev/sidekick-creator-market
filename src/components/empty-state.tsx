import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  children?: ReactNode;
};

export function EmptyState({ title, description, icon, children }: EmptyStateProps) {
  return (
    <section className="placeholder-panel w-full max-w-lg rounded-[2rem] border border-border p-7 text-center shadow-xl shadow-foreground/5 sm:p-10">
      <div className="state-icon mx-auto" aria-hidden="true">{icon ?? <span>✦</span>}</div>
      <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.055em] text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
        {description}
      </p>
      {children && <div className="mt-7 flex flex-wrap items-center justify-center gap-3">{children}</div>}
    </section>
  );
}