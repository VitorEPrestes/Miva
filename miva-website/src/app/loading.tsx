export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="relative mx-auto h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-[var(--color-border-subtle)]" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--color-accent-primary)]" />
        </div>
        <p className="mt-6 text-sm text-[var(--color-text-tertiary)]">
          Carregando...
        </p>
      </div>
    </div>
  );
}
