export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-muted">(c) 2026 Senet-code. Senet overview site. MIT License.</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-sm">
          <a href="https://github.com/Senet-code/senet-demo" rel="noopener noreferrer" className="text-text-muted transition-colors hover:text-accent">senet-demo docs</a>
          <a href="https://github.com/Senet-code/Senet-code.github.io" rel="noopener noreferrer" className="text-text-muted transition-colors hover:text-accent">Website repo</a>
          <a href="https://github.com/Senet-code/Senet-code.github.io/blob/main/docs/development/iteration-log.md" rel="noopener noreferrer" className="text-text-muted transition-colors hover:text-accent">Iteration log</a>
          <a href="https://github.com/Senet-code/Senet-code.github.io/blob/main/LICENSE" rel="noopener noreferrer" className="text-text-muted transition-colors hover:text-accent">License</a>
        </nav>
      </div>
    </footer>
  );
}
