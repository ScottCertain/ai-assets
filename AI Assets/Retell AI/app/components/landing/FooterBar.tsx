"use client";

export function FooterBar() {
  return (
    <footer className="border-t border-border bg-card px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <a
            href="#"
            className="font-serif text-lg font-semibold tracking-tight text-foreground"
          >
            Picked<span className="text-accent">Up</span>
          </a>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="transition-colors hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            Built for real estate teams.
          </p>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          © 2026 PickedUp. Every lead. Every call. Picked up.
        </p>
      </div>
    </footer>
  );
}
