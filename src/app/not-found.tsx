import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export default function NotFound() {
  return (
    <div className="container-ns flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center">
      <Logo size="lg" />
      <div>
        <p className="mb-2 font-display text-7xl font-bold tracking-tight text-stroke">404</p>
        <h1 className="mb-2 font-display text-2xl font-semibold uppercase tracking-wide">
          This page is off-grid
        </h1>
        <p className="text-sm text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved into the neutral state.
        </p>
      </div>
      <Link
        href="/"
        className="bg-white px-8 py-3.5 font-display text-[0.7rem] font-bold uppercase tracking-[0.25em] text-black transition-colors hover:bg-accent hover:text-white"
      >
        Back to home
      </Link>
    </div>
  );
}