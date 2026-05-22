import { Link } from "@tanstack/react-router";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-2 font-semibold text-lg tracking-tight ${
        light ? "text-white" : "text-foreground"
      }`}
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-40" />
        <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-primary to-primary-deep" />
      </span>
      Venova
    </Link>
  );
}
