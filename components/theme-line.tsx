export function ThemeLine({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-60 ${className}`}
      aria-hidden="true"
    />
  );
}
