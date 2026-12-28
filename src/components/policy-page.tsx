import type { ReactNode } from "react";

export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-md px-6 py-10">
        <a
          href="/"
          className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground"
        >
          Undertone
        </a>
        <h1 className="mt-10 font-display text-4xl leading-tight">{title}</h1>
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-foreground/90">
          {children}
        </div>
        <PolicyLinks />
      </div>
    </main>
  );
}

export function PolicyLinks() {
  return (
    <nav className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
      <a href="/terms">Terms</a>
      <a href="/privacy">Privacy</a>
      <a href="/refunds">Refunds</a>
      <a href="/shipping">Delivery</a>
    </nav>
  );
}
